// pages/stage/stage.js —— 阶段列表：解锁状态、进度、入口
const store = require('../../utils/store')
const { getLanguage } = require('../../data/languages')
const { getStages } = require('../../data/bank/index')

Page({
  data: {
    lang: '',
    langName: '',
    accent: '#4F46E5',
    nativeName: '',
    stages: [],
    streak: 0
  },

  onLoad(options) {
    this.lang = options.lang || store.getLang() || 'en'
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const lang = this.lang
    const info = getLanguage(lang)
    const nativeCode = store.getNative()
    const nativeMap = { zh: '中文', en: 'English', ja: '日本語' }

    const stages = getStages(lang).map((s, i) => {
      const st = store.getStageState(lang, s.id)
      const stats = store.stageStats(lang, s.id)
      return {
        id: s.id,
        name: s.name,
        subtitle: s.subtitle,
        passLine: s.passLine,
        total: s.practice.length,
        examTotal: s.exam.length,
        unlocked: !!st.unlocked || i === 0,
        passed: !!st.passed,
        best: st.best || 0,
        passedAt: st.passedAt || '',
        myCount: stats.count,
        avg: stats.avg,
        stateText: st.passed ? '已通过' : (st.unlocked || i === 0 ? '可练习' : '未解锁'),
        stateClass: st.passed ? 'pill green' : (st.unlocked || i === 0 ? 'pill' : 'pill gray')
      }
    })

    wx.setNavigationBarTitle({ title: info.name + ' · 阶段' })

    this.setData({
      lang,
      langName: info.name,
      accent: info.accent,
      nativeName: nativeMap[nativeCode] || '未选择',
      stages,
      streak: store.getStreak()
    })
  },

  goPractice(e) {
    const { id, unlocked } = e.currentTarget.dataset
    if (!unlocked) {
      wx.showToast({ title: '先通过上一阶段考试', icon: 'none' })
      return
    }
    wx.navigateTo({ url: `/pages/practice/practice?lang=${this.lang}&stage=${id}` })
  },

  goExam(e) {
    const { id, unlocked } = e.currentTarget.dataset
    if (!unlocked) {
      wx.showToast({ title: '先通过上一阶段考试', icon: 'none' })
      return
    }
    wx.navigateTo({ url: `/pages/exam/exam?lang=${this.lang}&stage=${id}` })
  }
})
