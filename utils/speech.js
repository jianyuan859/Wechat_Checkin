// utils/speech.js —— 示范朗读播放
// 只播包内预存音频（assets/audio/语言/句子id.mp3）。
// 不再依赖微信同声传译插件：个人主体/测试号加不了插件，TTS 那条路走不通，留着只会编译报错。
let audio = null

function getAudio() {
  if (!audio) {
    audio = wx.createInnerAudioContext()
    audio.obeyMuteSwitch = false
  }
  return audio
}

// 检查包内音频是否存在（assets/audio/语言/句子id.mp3）
// 代码包路径有的基础库认带斜杠的、有的只认相对路径，两种都试一次
function hasLocal(lang, id) {
  const candidates = [
    `assets/audio/${lang}/${id}.mp3`,
    `/assets/audio/${lang}/${id}.mp3`
  ]
  const fs = wx.getFileSystemManager()

  return new Promise(resolve => {
    let i = 0
    const tryNext = () => {
      if (i >= candidates.length) return resolve(null)
      const path = candidates[i++]
      fs.access({
        path,
        success: () => resolve(path),
        fail: tryNext
      })
    }
    tryNext()
  })
}

function playUrl(url, rate, onEnded) {
  const a = getAudio()
  a.stop()

  if (a._endHandler) {
    try { a.offEnded(a._endHandler) } catch (e) {}
    a._endHandler = null
  }
  if (onEnded) {
    const handler = () => {
      try { a.offEnded(handler) } catch (e) {}
      a._endHandler = null
      onEnded()
    }
    a._endHandler = handler
    a.onEnded(handler)
  }

  a.src = url
  try { a.playbackRate = rate || 1 } catch (e) {}
  a.play()
}

function stop() {
  if (audio) audio.stop()
}

// 播放示范音，返回 { source: 'local' }
function playDemo({ lang, id, text, slow }) {
  const rate = slow ? 0.75 : 1
  return hasLocal(lang, id).then(path => {
    if (path) {
      playUrl(path, rate)
      return { source: 'local' }
    }
    throw new Error('NO_AUDIO')
  })
}

module.exports = { playDemo, stop, playUrl }
