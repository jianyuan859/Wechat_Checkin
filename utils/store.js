// utils/store.js —— 所有本地数据读写都集中在这里
// 页面不直接碰 storage，后面换成云数据库时只改这一个文件
const { todayStr, yesterdayStr } = require('./util')
const { getStages, getStage } = require('../data/bank/index')

const KEYS = {
  LANG: 'sp_lang',
  NATIVE: 'sp_native',
  PROGRESS: 'sp_progress',
  PRACTICE: 'sp_practice_records',
  EXAM: 'sp_exam_records',
  POOL: 'sp_pool',
  CHECKIN: 'checkin_records',
  STATE: 'checkin_state'
}

function read(key, fallback) {
  const v = wx.getStorageSync(key)
  return (v === '' || v === null || v === undefined) ? fallback : v
}

function write(key, value) {
  wx.setStorageSync(key, value)
}

/* ---------------- 语言与母语 ---------------- */

function getLang() {
  return read(KEYS.LANG, '')
}

function setLang(code) {
  write(KEYS.LANG, code)
}

function getNative() {
  return read(KEYS.NATIVE, '')
}

function setNative(code) {
  write(KEYS.NATIVE, code)
}

/* ---------------- 阶段进度 ---------------- */

// 结构：{ en: { current:'L1', stages:{ L1:{ unlocked, passed, best, passedAt, examDate, examCount } } } }
function allProgress() {
  return read(KEYS.PROGRESS, {})
}

// 读取某语种进度，缺失的阶段按题库补齐（L1 默认解锁）
function getProgress(lang) {
  const all = allProgress()
  const stages = getStages(lang)
  const p = all[lang] || { current: stages.length ? stages[0].id : '', stages: {} }

  stages.forEach((s, i) => {
    if (!p.stages[s.id]) {
      p.stages[s.id] = {
        unlocked: i === 0,
        passed: false,
        best: 0,
        passedAt: '',
        examDate: '',
        examCount: 0
      }
    }
  })

  all[lang] = p
  write(KEYS.PROGRESS, all)
  return p
}

function getStageState(lang, stageId) {
  const p = getProgress(lang)
  return p.stages[stageId] || { unlocked: false, passed: false, best: 0, passedAt: '', examDate: '', examCount: 0 }
}

function updateStageState(lang, stageId, patch) {
  const all = allProgress()
  const stages = getStages(lang)
  const p = all[lang] || { current: stages[0] && stages[0].id, stages: {} }
  const prev = p.stages[stageId] || { unlocked: false, passed: false, best: 0, passedAt: '', examDate: '', examCount: 0 }
  p.stages[stageId] = Object.assign({}, prev, patch)
  all[lang] = p
  write(KEYS.PROGRESS, all)
}

// 通过考试：标记通过 + 解锁下一阶段 + 推进 current
function passStage(lang, stageId, score) {
  const stages = getStages(lang)
  const idx = stages.findIndex(s => s.id === stageId)
  const now = todayStr()

  updateStageState(lang, stageId, {
    passed: true,
    passedAt: now,
    best: Math.max(score, getStageState(lang, stageId).best || 0)
  })

  if (idx >= 0 && stages[idx + 1]) {
    updateStageState(lang, stages[idx + 1].id, { unlocked: true })
    const all = allProgress()
    all[lang].current = stages[idx + 1].id
    write(KEYS.PROGRESS, all)
  }
  return stages[idx + 1] || null
}

// 每日考试次数校验
function examQuota(lang, stageId, limit) {
  const st = getStageState(lang, stageId)
  const today = todayStr()
  const used = st.examDate === today ? (st.examCount || 0) : 0
  return { used, remain: Math.max(0, limit - used), limit }
}

function consumeExamQuota(lang, stageId) {
  const st = getStageState(lang, stageId)
  const today = todayStr()
  const used = st.examDate === today ? (st.examCount || 0) : 0
  updateStageState(lang, stageId, { examDate: today, examCount: used + 1 })
}

/* ---------------- 练习与考试记录 ---------------- */

const MAX_PRACTICE = 500

// 记录被挤出列表时，把它对应的录音文件一起删掉，避免长期占满用户目录
function removeAudioFiles(paths) {
  const list = (paths || []).filter(Boolean)
  if (!list.length) return
  let fs
  try {
    fs = wx.getFileSystemManager()
  } catch (e) {
    return
  }
  list.forEach(p => {
    try {
      fs.unlink({ filePath: p, fail() {} })
    } catch (e) {}
  })
}

function addPracticeRecord(record) {
  const list = read(KEYS.PRACTICE, [])
  list.unshift(record)
  const kept = list.slice(0, MAX_PRACTICE)
  const dropped = list.slice(MAX_PRACTICE)
  if (dropped.length) removeAudioFiles(dropped.map(r => r.audioPath))
  write(KEYS.PRACTICE, kept)
  markCheckIn(record.lang)
}

function getPracticeRecords(lang) {
  const list = read(KEYS.PRACTICE, [])
  return lang ? list.filter(r => r.lang === lang) : list
}

function addExamRecord(record) {
  const list = read(KEYS.EXAM, [])
  list.unshift(record)
  write(KEYS.EXAM, list.slice(0, 100))
}

function getExamRecords(lang) {
  const list = read(KEYS.EXAM, [])
  return lang ? list.filter(r => r.lang === lang) : list
}

// 某阶段练习过的不同句子数 + 平均分
function stageStats(lang, stageId) {
  const list = getPracticeRecords(lang).filter(r => r.stage === stageId)
  const ids = {}
  let sum = 0
  list.forEach(r => {
    ids[r.sentenceId] = 1
    sum += r.total
  })
  return {
    count: list.length,
    unique: Object.keys(ids).length,
    avg: list.length ? Math.round(sum / list.length) : 0
  }
}

function langStats(lang) {
  const list = getPracticeRecords(lang)
  let sum = 0
  list.forEach(r => { sum += r.total })
  return {
    count: list.length,
    avg: list.length ? Math.round(sum / list.length) : 0
  }
}

/* ---------------- 打卡（沿用原逻辑） ---------------- */

// 练习一次即算今日打卡；连续天数按自然日计算
function markCheckIn(lang) {
  const today = todayStr()
  const records = read(KEYS.CHECKIN, [])
  if (records.some(r => r.date === today)) return getStreak()

  const state = read(KEYS.STATE, { streak: 0 })
  const streak = records.some(r => r.date === yesterdayStr()) ? (state.streak || 0) + 1 : 1

  records.unshift({ date: today, lang, createdAt: Date.now() })
  write(KEYS.CHECKIN, records.slice(0, 400))
  write(KEYS.STATE, { streak, checkedToday: true, lastDate: today })
  return streak
}

function getStreak() {
  const state = read(KEYS.STATE, { streak: 0 })
  const records = read(KEYS.CHECKIN, [])
  const last = records[0] && records[0].date
  if (last && last !== todayStr() && last !== yesterdayStr()) return 0
  return state.streak || 0
}

function checkedToday() {
  const records = read(KEYS.CHECKIN, [])
  return records.some(r => r.date === todayStr())
}

module.exports = {
  KEYS, read, write,
  getLang, setLang, getNative, setNative,
  getProgress, getStageState, updateStageState, passStage,
  examQuota, consumeExamQuota,
  addPracticeRecord, getPracticeRecords,
  addExamRecord, getExamRecords,
  stageStats, langStats,
  markCheckIn, getStreak, checkedToday,
  getStage
}
