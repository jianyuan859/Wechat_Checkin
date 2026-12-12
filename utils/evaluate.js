// utils/evaluate.js —— 发音评测（纯本地，不连任何外部服务）
//
// 只能做"有没有认真、完整地念完"这类判断：解析录音波形，算出有效发声时长、
// 能量起伏、过零率，再和示范音时长比对。判不了"每个音标准不准"——那需要云端
// 音素级评测（要密钥、要额度、日语还不支持），已按需求放弃。
//
// 打分规则的关键：**完整度是硬门槛**。念到大半（覆盖 < 90%）总分封在 58 以内，
// 过不了"60 分才能进下一句"；念完整、节奏也对，才可能往 80 分以上走。
const CONFIG = require('./config')
const voice = require('./voice')
const { clamp } = require('./util')

const LOCAL_MAX = CONFIG.LOCAL_MAX || 88
const COMPLETE_RATIO = CONFIG.COMPLETE_RATIO || 0.9

// 兜底时长估算（没有示范音时长时才用）
function estimateDuration(text, lang) {
  if (lang === 'en') return text.trim().split(/\s+/).length * 0.33 + 0.5
  if (lang === 'ja') return text.replace(/[\s。、！？,.!?]/g, '').length * 0.18 + 0.5
  return text.replace(/[\s。、！？,.!?]/g, '').length * 0.24 + 0.4
}

// 覆盖率 → 总分上限。这是整套评分的核心：
//   ≥ 95%  念完整，允许冲到 88
//   90~95% 基本念完，封 78
//   60~90% 缺了一截，封 45~58（一定低于 60 分门槛）
//   < 60%  只念了开头，封 30~45
function completenessCap(coverage) {
  if (coverage >= 0.95) return LOCAL_MAX
  if (coverage >= COMPLETE_RATIO) return 78
  if (coverage >= 0.6) return Math.round(45 + (coverage - 0.6) / 0.3 * 13)
  if (coverage >= 0.35) return Math.round(30 + (coverage - 0.35) / 0.25 * 15)
  return 30
}

// 核心：用语音特征算分
// f：voice.summarize 的输出；ref：这句示范音的时长（秒）
function scoreFromFeatures(f, ref) {
  const refDur = Math.max(ref, 0.6)
  if (!f || f.peak < 0.012 || f.voicedRatio < 0.1 || f.activeDuration < 0.3) {
    return {
      total: 18 + Math.round(Math.min(10, (f ? f.voicedRatio : 0) * 40)),
      accuracy: 20, fluency: 15, integrity: 12,
      coverage: 0,
      reason: 'noVoice'
    }
  }

  const clip = f.duration
  // 完整度怎么算：拿"真正出声的时长"和"这句示范音大概该出声多久"比。
  // 正常朗读里有效发声（能量过门限的帧）大约占整段的 60%，所以基准 = 示范时长 × 0.6。
  // 直接用录音总长会被首尾静音带偏，直接用出声时长又会被气口、清辅音压低，这个折中实测最稳。
  const VOICE_DENSITY = 0.6
  const expectedVoiced = Math.max(refDur * VOICE_DENSITY, 0.4)
  const coverage = clamp(f.activeDuration / expectedVoiced, 0, 3)
  const ratio = coverage
  const durScore = clamp(Math.round(100 - 45 * Math.abs(Math.log(ratio))), 15, 100)
  const varScore = clamp(Math.round(f.variability / 0.38 * 100), 0, 100)
  const zcrScore = clamp(Math.round((f.zcrMean - 0.025) / 0.04 * 100), 0, 100)
  const rhythm = Math.round(varScore * 0.6 + zcrScore * 0.4)

  let accuracy = Math.round(rhythm * 0.55 + durScore * 0.45)
  let fluency = Math.round(rhythm * 0.65 + durScore * 0.35)
  let integrity = Math.round(clamp(coverage, 0, 1) * 100)
  if (f.gapCount > 6 && f.voicedRatio < 0.45) fluency = Math.max(25, fluency - 12)

  let total = Math.round(accuracy * 0.45 + fluency * 0.25 + integrity * 0.3)
  total = Math.min(total, completenessCap(coverage))

  // ② 不像在读整句（起伏、过零率双低）：哼声、杂音
  // ③ 从头到尾一个调、几乎不断：持续哼声
  const speechLike = f.variability >= 0.16 && f.zcrMean >= 0.045
  const sustainedTone = f.voicedRatio > 0.94 && f.variability < 0.28

  if (!speechLike || sustainedTone) {
    const cap = sustainedTone && f.variability < 0.15 ? 30 : 40
    total = Math.min(total, cap)
    accuracy = Math.min(accuracy, 48)
    fluency = Math.min(fluency, 40)
    integrity = Math.min(integrity, 48)
    return { total, accuracy, fluency, integrity, coverage: Math.round(coverage * 100), reason: 'noSpeech' }
  }
  if (f.peak < 0.03) {
    total = Math.min(total, 68)
    accuracy = Math.min(accuracy, 72)
  }

  total = clamp(total, 15, LOCAL_MAX)
  accuracy = clamp(accuracy, 10, 96)
  fluency = clamp(fluency, 10, 95)

  return {
    total,
    accuracy,
    fluency,
    integrity,
    coverage: Math.round(coverage * 100),
    reason: coverage < COMPLETE_RATIO ? 'incomplete' : ''
  }
}

// 拿不到波形时的降级：只按时长，且上限压死，不让它冒充"读得不错"
function durationOnly(ref, duration) {
  const coverage = clamp(duration / Math.max(ref, 0.6), 0, 3)
  const total = Math.min(completenessCap(coverage), 45)
  return {
    total,
    accuracy: total,
    fluency: total,
    integrity: Math.round(clamp(coverage, 0, 1) * 100),
    coverage: Math.round(coverage * 100),
    reason: coverage < COMPLETE_RATIO ? 'incomplete' : 'noAnalysis'
  }
}

// 对外入口
function evaluate({ filePath, text, lang, duration, refDuration }) {
  const ref = refDuration || estimateDuration(text, lang)
  return voice.analyze(filePath).then(f => {
    if (!f) return Object.assign(durationOnly(ref, duration || 0), { provider: 'local' })
    return Object.assign(scoreFromFeatures(f, ref), { provider: 'local', features: f })
  })
}

module.exports = { evaluate, estimateDuration, scoreFromFeatures, completenessCap }
