// utils/config.js —— 全局配置，改这里就能切换运行模式
const CONFIG = {
  PASS_LINE: 80,
  DAILY_EXAM_LIMIT: 3,
  NEXT_LINE: 60,
  COMPLETE_RATIO: 0.9,
  LOCAL_MAX: 88,

  // 录音参数：16k 单声道
  // format 用 wav：波形不压缩，能直接读 PCM 做分析（不依赖 decodeAudioData）
  RECORDER: {
    duration: 30000,
    format: 'wav',
    sampleRate: 16000,
    numberOfChannels: 1,
    encodeBitRate: 48000
  }
}

module.exports = CONFIG
