// pages/mine/mine.js —— 我的：总览、各语种进度、最近练习
const store = require('../../utils/store')
const speech = require('../../utils/speech')
const { LANGUAGES, NATIVE_OPTIONS, getLanguage } = require('../../data/languages')
const { getStages } = require('../../data/bank/index')
const { todayStr } = require('../../utils/util')

Page({
  data: {
    nativeName: '',
    streak: 0,
    checkedToday: false,
    totalCount: 0,
    todayCount: 0,
    avg: 0,
    passedStages: 0,
    totalStages: 0,
    langs: [],
    records: [],
    playingId: ''
  },

  onShow() {
    const nativeCode = store.getNative()
    const nativeItem = NATIVE_OPTIONS.find(n => n.code === nativeCode)
    const all = store.getPracticeRecords()
    let sum = 0
    all.forEach(r => { sum += r.total })
    let passedStages = 0
    let totalStages = 0
    const langs = LANGUAGES.map(l => {
      const stages = getStages(l.code).map(s => {
        const st = store.getStageState(l.code, s.id)
        const stats = store.stageStats(l.code, s.id)
        totalStages++
        if (st.passed) passedStages++
        return {
          id: s.id,
          name: s.name,
          passed: !!st.passed,
          unlocked: !!st.unlocked,
          best: st.best || 0,
          avg: stats.avg,
          count: stats.count
        }
      })
      return { code: l.code, name: l.name, accent: l.accent, stages }
    })
    const stageNames = {}
    LANGUAGES.forEach(l => {
      getStages(l.code).forEach(s => { stageNames[l.code + '-' + s.id] = s.name })
    })

    const records = all.slice(0, 20).map(r => {
      const langInfo = getLanguage(r.lang)
      return Object.assign({}, r, {
        langName: langInfo.name,
        stageName: stageNames[r.lang + '-' + r.stage] || r.stage,
        timeText: this.formatTime(r.createdAt),
        hasAudio: !!r.audioPath
      })
    })

    this.setData({
      nativeName: nativeItem ? nativeItem.name : '未选择',
      streak: store.getStreak(),
      checkedToday: store.checkedToday(),
      totalCount: all.length,
      todayCount: all.filter(r => r.date === todayStr()).length,
      avg: all.length ? Math.round(sum / all.length) : 0,
      passedStages,
      totalStages,
      langs,
      records,
      playingId: ''
    })
  },
  playRecord(e) {
    const id = e.currentTarget.dataset.id
    const rec = this.data.records.find(r => r.id === id)
    if (!rec || !rec.audioPath) return

    if (this.data.playingId === id) {
      speech.stop()
      this.setData({ playingId: '' })
      return
    }

    const fs = wx.getFileSystemManager()
    fs.access({
      path: rec.audioPath,
      success: () => {
        this.setData({ playingId: id })
        speech.playUrl(rec.audioPath, 1, () => {
          this.setData({ playingId: '' })
        })
      },
      fail: () => {
        wx.showToast({ title: '这条录音已被清理', icon: 'none' })
      }
    })
  },

  formatTime(ts) {
    const d = new Date(ts)
    const pad = n => String(n).padStart(2, '0')
    return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
  },

  changeNative() {
    const names = NATIVE_OPTIONS.map(n => n.name)
    wx.showActionSheet({
      itemList: names,
      success: res => {
        const item = NATIVE_OPTIONS[res.tapIndex]
        store.setNative(item.code)
        getApp().globalData.native = item.code
        this.onShow()
        wx.showToast({ title: '已切换母语', icon: 'none' })
      }
    })
  },

  openLang(e) {
    const code = e.currentTarget.dataset.code
    store.setLang(code)
    getApp().globalData.lang = code
    wx.navigateTo({ url: '/pages/stage/stage?lang=' + code })
  },

  openHistory() {
    wx.navigateTo({ url: '/pages/history/history' })
  },

  goPractice() {
    wx.switchTab({ url: '/pages/index/index' })
  }
})
