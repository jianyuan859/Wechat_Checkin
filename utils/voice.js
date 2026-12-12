// utils/voice.js —— 录音语音分析
// 作用：把录音解析成波形，算出「到底有没有在说话、说了多长、有没有停顿起伏」
// 这套分析不判断"每个音标准不准"（纯前端做不到），但能判掉哼哼、静音、只念半句这些糊弄
//
// 录音格式是 wav，直接按 RIFF 解析 PCM，不依赖 decodeAudioData，
// 避免部分机型解码失败后只能按语速瞎估分（那正是"随便哼也给高分"的来源）。

const FRAME = 0.02

// 纯函数：输入波形和采样率，输出逐帧能量与过零率
// 拆成纯函数是为了能在 Node 里拿真实音频验证算法
function frameStats(data, sampleRate) {
  const frameLen = Math.max(1, Math.round(sampleRate * FRAME))
  const frames = Math.floor(data.length / frameLen)
  const rms = new Float32Array(frames)
  const zcr = new Float32Array(frames)

  for (let i = 0; i < frames; i++) {
    const start = i * frameLen
    let sum = 0
    let cross = 0
    let prev = data[start]
    for (let j = 0; j < frameLen; j++) {
      const v = data[start + j]
      sum += v * v
      if ((v >= 0) !== (prev >= 0)) cross++
      prev = v
    }
    rms[i] = Math.sqrt(sum / frameLen)
    zcr[i] = cross / frameLen
  }

  return { rms, zcr, frameLen, duration: data.length / sampleRate }
}

// 纯函数：从逐帧数据算出可判分的特征
function summarize(f) {
  const { rms, zcr } = f
  const n = rms.length
  if (!n) {
    return {
      duration: 0, peak: 0, floor: 0, threshold: 0, voicedRatio: 0,
      activeDuration: 0, variability: 0, zcrMean: 0, gapCount: 0, segmentCount: 0
    }
  }
  const sorted = Array.from(rms).sort((a, b) => a - b)
  const quantile = q => sorted[Math.min(n - 1, Math.max(0, Math.floor(n * q)))]
  const floor = quantile(0.15)
  const peak = sorted[n - 1]
  let threshold = Math.max(0.004, floor * 3, peak * 0.12)

  // 用底噪三倍做门限时，如果整段都"很响"（连续哼声、一直没停的朗读）会一帧都判不出来，
  // 这时退成按峰值定门限，保证连续发声也能被分析，再由分数逻辑区分人声和哼声
  const loudCount = rms.reduce((c, v) => (v > threshold ? c + 1 : c), 0)
  if (loudCount === 0) threshold = Math.max(0.004, peak * 0.12)

  let voiced = 0
  let sum = 0
  let sumSq = 0
  let zsum = 0
  let gapCount = 0
  let silentRun = 0
  let segmentCount = 0
  let inSegment = false
  const flags = new Array(n)

  for (let i = 0; i < n; i++) {
    const on = rms[i] > threshold
    flags[i] = on
    if (on) {
      voiced++
      sum += rms[i]
      sumSq += rms[i] * rms[i]
      zsum += zcr[i]
      if (silentRun * FRAME >= 0.12) gapCount++
      if (!inSegment) {
        segmentCount++
        inSegment = true
      }
      silentRun = 0
    } else {
      silentRun++
      if (silentRun * FRAME >= 0.12) inSegment = false
    }
  }

  const mean = voiced ? sum / voiced : 0
  const std = voiced ? Math.sqrt(Math.max(0, sumSq / voiced - mean * mean)) : 0

  return {
    duration: f.duration,
    peak,
    floor,
    threshold,
    voicedRatio: voiced / n,
    activeDuration: voiced * FRAME,
    variability: mean ? std / mean : 0,
    zcrMean: voiced ? zsum / voiced : 0,
    gapCount,
    segmentCount
  }
}

/* ---------------- 读取与解析录音 ---------------- */

function readFile(filePath) {
  return new Promise((resolve, reject) => {
    wx.getFileSystemManager().readFile({
      filePath,
      success: res => resolve(res.data),
      fail: () => reject(new Error('读取录音文件失败'))
    })
  })
}

function fourCC(view, offset) {
  return String.fromCharCode(
    view.getUint8(offset), view.getUint8(offset + 1),
    view.getUint8(offset + 2), view.getUint8(offset + 3)
  )
}

// 解析 wav：走 chunk 找到 fmt 和 data，支持 8/16/24/32 位 PCM 与 32 位浮点
// 返回 { data: Float32Array, sampleRate }
function parseWav(buffer) {
  const view = new DataView(buffer)
  if (view.byteLength < 44) return null
  if (fourCC(view, 0) !== 'RIFF' || fourCC(view, 8) !== 'WAVE') return null

  let offset = 12
  let fmt = null
  let dataChunk = null

  while (offset + 8 <= view.byteLength) {
    const id = fourCC(view, offset)
    const size = view.getUint32(offset + 4, true)
    const body = offset + 8

    if (id === 'fmt ') {
      fmt = {
        format: view.getUint16(body, true),
        channels: view.getUint16(body + 2, true),
        sampleRate: view.getUint32(body + 4, true),
        bits: view.getUint16(body + 14, true)
      }
    } else if (id === 'data') {
      dataChunk = { start: body, size: Math.min(size, view.byteLength - body) }
      break
    }

    offset = body + size + (size % 2)
  }

  if (!fmt || !dataChunk || !fmt.channels || !fmt.sampleRate) return null

  const { format, channels, sampleRate, bits } = fmt
  const bytesPerSample = bits / 8
  const frames = Math.floor(dataChunk.size / (bytesPerSample * channels))
  const out = new Float32Array(frames)
  for (let i = 0; i < frames; i++) {
    const p = dataChunk.start + i * bytesPerSample * channels
    let v = 0
    if (format === 3 && bits === 32) {
      v = view.getFloat32(p, true)
    } else if (bits === 8) {
      v = (view.getUint8(p) - 128) / 128
    } else if (bits === 16) {
      v = view.getInt16(p, true) / 32768
    } else if (bits === 24) {
      const b0 = view.getUint8(p)
      const b1 = view.getUint8(p + 1)
      const b2 = view.getInt8(p + 2)
      v = ((b2 << 16) | (b1 << 8) | b0) / 8388608
    } else if (bits === 32) {
      v = view.getInt32(p, true) / 2147483648
    }
    out[i] = v
  }

  return { data: out, sampleRate }
}

// 解码录音文件（wav 自解析，其他格式退回 WebAudio）
function decode(filePath) {
  return readFile(filePath).then(buffer => {
    const wav = parseWav(buffer)
    if (wav) return wav

    return new Promise((resolve, reject) => {
      let ctx
      try {
        ctx = wx.createWebAudioContext()
      } catch (e) {
        return reject(new Error('当前基础库不支持音频分析'))
      }

      let settled = false
      const ok = buf => {
        if (settled) return
        settled = true
        if (!buf) return reject(new Error('解码失败'))
        resolve({ data: buf.getChannelData(0), sampleRate: buf.sampleRate || 44100 })
      }
      const bad = e => {
        if (settled) return
        settled = true
        reject(e instanceof Error ? e : new Error('解码失败'))
      }

      try {
        const ret = ctx.decodeAudioData(buffer, ok, bad)
        if (ret && typeof ret.then === 'function') ret.then(ok, bad)
      } catch (e) {
        bad(e)
      }
    })
  })
}

// 分析一段录音，拿不到波形时 resolve(null)，由调用方退回保守评分
function analyze(filePath) {
  return decode(filePath)
    .then(w => summarize(frameStats(w.data, w.sampleRate)))
    .catch(() => null)
}

module.exports = { analyze, frameStats, summarize, parseWav, FRAME }
