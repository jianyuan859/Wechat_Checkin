// pages/practice/practice.js —— 日常练习：洗牌抽句 → 听示范 → 跟读 → 打分 → 记录
const store = require('../../utils/store')
const pool = require('../../utils/pool')
const speech = require('../../utils/speech')
const CONFIG = require('../../utils/config')
const { getStage, getTranslation } = require('../../data/bank/index')
const { getLanguage } = require('../../data/languages')
const { evaluate } = require('../../utils/evaluate')
const { todayStr, scoreLevel } = require('../../utils/util')
const durationMap = require('../../data/audio-duration')

Page({
  data: {
    lang: '',
    stageId: '',
    stageName: '',
    accent: '#4F46E5',
    text: '',
    translation: '',
    sentenceId: '',
    poolText: '',
    recording: false,
    scoring: false,
    hasResult: false,
    score: null,
    level: null,
    canPrev: false,
    todayCount: 0,
    streak: 0,
    errorMsg: '',
    noVoice: false,
    warnText: '',
    coverage: 0,
    nextLine: 60,
    passThis: false
  },

  onLoad(options) {
    this.lang = options.lang || store.getLang() || 'en'
    this.stageId = options.stage || ''
    this.stage = getStage(this.lang, this.stageId)
    this.native = store.getNative()

    if (!this.stage) {
      wx.showToast({ title: '阶段不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 800)
      return
    }

    const info = getLanguage(this.lang)
    wx.setNavigationBarTitle({ title: info.name + ' · ' + this.stage.name })
    this.history = []
    this.cursor = -1

    this.setData({
      lang: this.lang,
      stageId: this.stageId,
      stageName: this.stage.name,
      accent: info.accent,
      todayCount: this.countToday(),
      streak: store.getStreak()
    })

    this.initRecorder()
    this.setData({ nextLine: CONFIG.NEXT_LINE })
    this.loadNext()
  },

  onUnload() {
    speech.stop()
    if (this.data.recording) this.recorder.stop()
  },

  countToday() {
    const today = todayStr()
    return store.getPracticeRecords(this.lang).filter(r => r.date === today).length
  },

  /* ---------------- 取句与前后切换 ---------------- */

  loadNext() {
    const list = this.stage.practice
    const r = pool.nextIndex(this.lang, this.stageId, list.length)
    if (r.index < 0) return

    const entry = {
      item: list[r.index],
      poolText: `第 ${r.round} 轮 · ${r.done}/${r.total}`
    }
    this.history = this.history.slice(0, this.cursor + 1)
    this.history.push(entry)
    this.cursor = this.history.length - 1

    this.showEntry(entry)
  },

  prev() {
    if (this.data.scoring) return
    if (this.cursor <= 0) {
      wx.showToast({ title: '已经是第一句了', icon: 'none' })
      return
    }
    this.cursor -= 1
    this.showEntry(this.history[this.cursor])
  },

  showEntry(entry) {
    const item = entry.item
    this.currentItem = item
    this.setData({
      sentenceId: item.id,
      text: item.text,
      translation: getTranslation(item, this.native, this.lang),
      poolText: entry.poolText,
      canPrev: this.cursor > 0,
      hasResult: false,
      score: null,
      level: null,
      errorMsg: '',
      noVoice: false,
      warnText: '',
      coverage: 0
    })
  },

  /* ---------------- 录音 ---------------- */

  initRecorder() {
    this.recorder = wx.getRecorderManager()

    this.recorder.onStop(res => {
      this.setData({ recording: false })
      if (!res || !res.tempFilePath) return
      this.audioPath = res.tempFilePath
      this.audioDuration = Math.max(0.4, (res.duration || 0) / 1000)
      this.submit()
    })

    this.recorder.onError(err => {
      this.setData({ recording: false, errorMsg: '录音失败：' + (err.errMsg || '未知错误') })
    })
  },

  toggleRecord() {
    if (this.data.scoring) return
    speech.stop()

    if (this.data.recording) {
      this.recorder.stop()
      return
    }
    this.audioPath = ''
    this.audioDuration = 0

    this.setData({
      recording: true,
      errorMsg: '',
      hasResult: false,
      score: null,
      level: null,
      noVoice: false,
      warnText: '',
      coverage: 0,
      passThis: false
    })

    this.recorder.start(CONFIG.RECORDER)
  },
  saveRecording(tempPath, id) {
    return new Promise(resolve => {
      let fs
      try {
        fs = wx.getFileSystemManager()
      } catch (e) {
        return resolve('')
      }
      const dir = `${wx.env.USER_DATA_PATH}/records`
      const ext = (tempPath.match(/\.(wav|mp3|aac|m4a)$/i) || [null, 'wav'])[1].toLowerCase()
      const copy = () => {
        const dest = `${dir}/${id}.${ext}`
        fs.copyFile({
          srcPath: tempPath,
          destPath: dest,
          success: () => resolve(dest),
          fail: () => resolve('')
        })
      }
      fs.mkdir({
        dirPath: dir,
        recursive: true,
        success: copy,
        fail: copy
      })
    })
  },

  submit() {
    this.setData({ scoring: true })
    const item = this.currentItem

    evaluate({
      filePath: this.audioPath,
      text: item.text,
      lang: this.lang,
      duration: this.audioDuration,
      refDuration: durationMap[item.id]
    }).then(score => {
      const recordId = `${this.lang}-${this.stageId}-${Date.now()}`

      this.saveRecording(this.audioPath, recordId).then(savedPath => {
        const record = {
          id: recordId,
          lang: this.lang,
          stage: this.stageId,
          sentenceId: item.id,
          text: item.text,
          total: score.total,
          accuracy: score.accuracy,
          fluency: score.fluency,
          integrity: score.integrity,
          duration: Math.round(this.audioDuration),
          audioPath: savedPath || '',
          provider: score.provider || '',
          createdAt: Date.now(),
          date: todayStr()
        }
        store.addPracticeRecord(record)

        this.setData({
          scoring: false,
          hasResult: true,
          score,
          level: scoreLevel(score.total),
          todayCount: this.countToday(),
          streak: store.getStreak(),
          passThis: score.total >= CONFIG.NEXT_LINE,
          noVoice: score.reason === 'noVoice',
          coverage: score.coverage || 0,
          warnText: score.reason === 'noVoice'
            ? '没检测到清晰的朗读。靠近麦克风，把整句念完再结束录音。'
            : (score.reason === 'noSpeech'
              ? '这段录音不像在读整句（更像哼声或杂音）。请照着句子念出来，别只出声。'
              : (score.reason === 'incomplete'
                ? `这次完整度只有 ${score.coverage || 0}%，没念完整，分数过不了 ${CONFIG.NEXT_LINE}。跟着示范的节奏把整句念完。`
                : (score.reason === 'noAnalysis'
                  ? '这台设备没能解析录音，本次分数只按语速估算，仅供参考。'
                  : '')))
        })
      })
    }).catch(err => {
      this.setData({
        scoring: false,
        errorMsg: err.message === 'NO_AUDIO' ? '这句还没有示范音频' : (err.message || '评分失败，请重试')
      })
    })
  },

  /* ---------------- 播放 ---------------- */

  playDemo() {
    if (this.data.recording) return
    this.play(false)
  },

  playSlow() {
    if (this.data.recording) return
    this.play(true)
  },

  play(slow) {
    speech.playDemo({
      lang: this.lang,
      id: this.currentItem.id,
      text: this.currentItem.text,
      slow
    }).then(() => {
      this.setData({ errorMsg: '' })
    }).catch(err => {
      this.setData({
        errorMsg: err.message === 'NO_AUDIO'
          ? '这句还没有示范音频，跑一下 tools/gen-audio.py 补上'
          : err.message
      })
    })
  },

  playMine() {
    if (!this.audioPath) return
    speech.playUrl(this.audioPath, 1)
  },

  next() {
    if (this.data.scoring) return
    speech.stop()
    if (this.cursor < this.history.length - 1) {
      this.cursor += 1
      this.showEntry(this.history[this.cursor])
      return
    }
    const s = this.data.score
    const line = CONFIG.NEXT_LINE || 60
    if (!s) {
      wx.showToast({ title: '先录一遍，或者点「换一句」', icon: 'none' })
      return
    }
    if (s.total < line) {
      wx.showToast({ title: `这句 ${s.total} 分，到 ${line} 分才能进下一句`, icon: 'none' })
      return
    }
    this.loadNext()
  },
  skip() {
    if (this.data.scoring) return
    speech.stop()
    this.loadNext()
  }
})
