// pages/exam/exam.js —— 阶段考试：独立题库、考中禁听示范、逐句录音、最后统一结算
const store = require('../../utils/store')
const speech = require('../../utils/speech')
const CONFIG = require('../../utils/config')
const { getStage, getTranslation } = require('../../data/bank/index')
const { getLanguage } = require('../../data/languages')
const { evaluate } = require('../../utils/evaluate')
const { todayStr } = require('../../utils/util')
const durationMap = require('../../data/audio-duration')

Page({
  data: {
    phase: 'intro',
    lang: '',
    stageId: '',
    stageName: '',
    accent: '#4F46E5',
    questions: [],
    idx: 0,
    total: 0,
    passLine: 80,
    passed: false,
    best: 0,
    results: [],
    recording: false,
    scoring: false,
    currentIndex: 0,
    remain: 0,
    limit: 3,
    errorMsg: ''
  },

  onLoad(options) {
    this.lang = options.lang || store.getLang() || 'en'
    this.stageId = options.stage || ''
    this.stage = getStage(this.lang, this.stageId)

    if (!this.stage) {
      wx.showToast({ title: '阶段不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 800)
      return
    }

    const info = getLanguage(this.lang)
    this.native = store.getNative()
    const state = store.getStageState(this.lang, this.stageId)
    const quota = store.examQuota(this.lang, this.stageId, CONFIG.DAILY_EXAM_LIMIT)

    wx.setNavigationBarTitle({ title: info.name + ' · 阶段考试' })
    this.setData({
      lang: this.lang,
      stageId: this.stageId,
      stageName: this.stage.name,
      accent: info.accent,
      passLine: this.stage.passLine || CONFIG.PASS_LINE,
      limit: CONFIG.DAILY_EXAM_LIMIT,
      remain: quota.remain,
      best: state.best || 0,
      questions: this.stage.exam.map(q => ({
        id: q.id,
        text: q.text,
        translation: getTranslation(q, this.native, this.lang)
      }))
    })

    this.initRecorder()
  },

  onUnload() {
    speech.stop()
    if (this.data.recording) this.recorder.stop()
  },

  initRecorder() {
    this.recorder = wx.getRecorderManager()
    this.recorder.onStop(res => {
      this.setData({ recording: false })
      if (!res || !res.tempFilePath) return
      this.audioPath = res.tempFilePath
      this.audioDuration = Math.max(0.5, (res.duration || 0) / 1000)
      this.gradeCurrent()
    })
    this.recorder.onError(err => {
      this.setData({ recording: false, errorMsg: '录音失败：' + (err.errMsg || '未知错误') })
    })
  },
  listen(e) {
    if (this.data.phase !== 'intro') {
      wx.showToast({ title: '考试中不能听示范', icon: 'none' })
      return
    }
    const i = e.currentTarget.dataset.index
    const q = this.data.questions[i]
    speech.playDemo({
      lang: this.lang,
      id: q.id,
      text: q.text
    }).catch(() => {
      wx.showToast({ title: '暂无示范音频', icon: 'none' })
    })
  },

  startExam() {
    const quota = store.examQuota(this.lang, this.stageId, CONFIG.DAILY_EXAM_LIMIT)
    if (quota.remain <= 0) {
      wx.showModal({
        title: '今天的考试次数用完了',
        content: `每天最多考 ${quota.limit} 次，明天再来。练熟一点再考更稳。`,
        showCancel: false
      })
      return
    }
    store.consumeExamQuota(this.lang, this.stageId)
    speech.stop()

    this.setData({
      phase: 'running',
      idx: 0,
      results: [],
      recording: false,
      scoring: false,
      errorMsg: '',
      remain: Math.max(0, quota.remain - 1),
      currentIndex: 0
    })
  },

  toggleRecord() {
    if (this.data.scoring) return
    if (this.data.recording) {
      this.recorder.stop()
      return
    }

    this.audioPath = ''
    this.setData({ recording: true, errorMsg: '' })
    this.recorder.start(CONFIG.RECORDER)
  },
  gradeCurrent() {
    const q = this.data.questions[this.data.idx]
    if (!q) return
    this.setData({ scoring: true })

    evaluate({
      filePath: this.audioPath,
      text: q.text,
      lang: this.lang,
      duration: this.audioDuration,
      refDuration: durationMap[q.id]
    }).then(score => {
      const results = this.data.results.concat([{
        id: q.id,
        text: q.text,
        total: score.total,
        accuracy: score.accuracy,
        fluency: score.fluency,
        integrity: score.integrity,
        coverage: score.coverage || 0,
        noVoice: score.reason === 'noVoice',
        noSpeech: score.reason === 'noSpeech',
        incomplete: score.reason === 'incomplete',
        noAnalysis: score.reason === 'noAnalysis'
      }])

      const nextIdx = this.data.idx + 1
      this.setData({
        scoring: false,
        results,
        idx: nextIdx,
        currentIndex: nextIdx
      })

      if (nextIdx >= this.data.questions.length) this.finish(results)
    }).catch(err => {
      this.setData({
        scoring: false,
        errorMsg: err.message === 'NO_AUDIO' ? '评分服务不可用' : (err.message || '评分失败，请重录')
      })
    })
  },

  finish(results) {
    let sum = 0
    results.forEach(r => { sum += r.total })
    const total = Math.round(sum / Math.max(1, results.length))
    const passed = total >= this.data.passLine
    const state = store.getStageState(this.lang, this.stageId)
    const best = Math.max(state.best || 0, total)

    store.addExamRecord({
      id: `${this.lang}-${this.stageId}-${Date.now()}`,
      lang: this.lang,
      stage: this.stageId,
      total,
      passed,
      date: todayStr(),
      createdAt: Date.now(),
      detail: results
    })

    let unlocked = null
    if (passed) {
      unlocked = store.passStage(this.lang, this.stageId, total)
    } else {
      store.updateStageState(this.lang, this.stageId, { best })
    }

    store.markCheckIn(this.lang)

    this.setData({
      phase: 'done',
      total,
      passed,
      best,
      results,
      unlockedName: unlocked ? unlocked.name : ''
    })

    if (passed) {
      wx.vibrateShort({ type: 'medium' })
    }
  },

  backToStage() {
    wx.navigateBack()
  },

  retry() {
    this.setData({ phase: 'intro', results: [], idx: 0 })
  }
})
