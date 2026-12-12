// pages/index/index.js —— 首页：选母语 + 选语种
const store = require('../../utils/store')
const { LANGUAGES, NATIVE_OPTIONS } = require('../../data/languages')
const { getStages } = require('../../data/bank/index')

Page({
  data: {
    list: [],
    nativeCode: '',
    nativeName: '',
    nativeOptions: NATIVE_OPTIONS,
    showNative: false,
    streak: 0,
    checkedToday: false
  },

  onShow() {
    const nativeCode = store.getNative()
    const nativeItem = NATIVE_OPTIONS.find(n => n.code === nativeCode)
    const list = LANGUAGES.map(l => {
      const stages = getStages(l.code)
      let passed = 0
      stages.forEach(s => {
        if (store.getStageState(l.code, s.id).passed) passed++
      })
      const progress = store.getProgress(l.code)
      const currentStage = stages.find(s => s.id === progress.current) || stages[0]

      return {
        code: l.code,
        name: l.name,
        nativeName: l.nativeName,
        flag: l.flag,
        accent: l.accent,
        desc: l.desc,
        passed,
        total: stages.length,
        pct: stages.length ? Math.round(passed / stages.length * 100) : 0,
        currentName: currentStage ? currentStage.name : '暂无阶段'
      }
    })

    this.setData({
      list,
      nativeCode: nativeItem ? nativeItem.code : '',
      nativeName: nativeItem ? nativeItem.name : '',
      streak: store.getStreak(),
      checkedToday: store.checkedToday(),
      showNative: !nativeItem
    })
  },

  openNative() {
    this.setData({ showNative: true })
  },

  closeNative() {
    if (!this.data.nativeCode) {
      wx.showToast({ title: '请先选择母语', icon: 'none' })
      return
    }
    this.setData({ showNative: false })
  },

  noop() {},

  pickNative(e) {
    const code = e.currentTarget.dataset.code
    const item = NATIVE_OPTIONS.find(n => n.code === code)
    store.setNative(code)
    getApp().globalData.native = code
    this.setData({
      nativeCode: code,
      nativeName: item ? item.name : '',
      showNative: false
    })
  },

  openLang(e) {
    if (!this.data.nativeCode) {
      this.setData({ showNative: true })
      return
    }
    const code = e.currentTarget.dataset.code
    store.setLang(code)
    getApp().globalData.lang = code
    wx.navigateTo({ url: '/pages/stage/stage?lang=' + code })
  },

  goMine() {
    wx.switchTab({ url: '/pages/mine/mine' })
  }
})
