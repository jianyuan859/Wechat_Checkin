// pages/history/history.js —— 全部练习记录
const store = require('../../utils/store')
const speech = require('../../utils/speech')
const { LANGUAGES } = require('../../data/languages')
const { getStage } = require('../../data/bank/index')

Page({
  data: {
    tabs: [],
    active: 'all',
    records: [],
    total: 0,
    avg: 0,
    playingId: ''
  },

  onLoad() {
    const tabs = [{ code: 'all', name: '全部' }].concat(
      LANGUAGES.map(l => ({ code: l.code, name: l.name }))
    )
    this.setData({ tabs })
    this.refresh('all')
  },

  refresh(active) {
    const all = store.getPracticeRecords(active === 'all' ? '' : active)
    let sum = 0
    all.forEach(r => { sum += r.total })

    const records = all.map(r => {
      const stage = getStage(r.lang, r.stage)
      const d = new Date(r.createdAt)
      const pad = n => String(n).padStart(2, '0')
      return Object.assign({}, r, {
        stageName: stage ? stage.name : r.stage,
        hasAudio: !!r.audioPath,
        timeText: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
      })
    })

    this.setData({
      active,
      records,
      total: all.length,
      avg: all.length ? Math.round(sum / all.length) : 0,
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

    wx.getFileSystemManager().access({
      path: rec.audioPath,
      success: () => {
        this.setData({ playingId: id })
        speech.playUrl(rec.audioPath, 1, () => this.setData({ playingId: '' }))
      },
      fail: () => wx.showToast({ title: '这条录音已被清理', icon: 'none' })
    })
  },

  switchTab(e) {
    this.refresh(e.currentTarget.dataset.code)
  },

  clearAll() {
    wx.showModal({
      title: '确认清空？',
      content: '会删除本地全部练习记录和阶段进度，不可恢复。',
      success: res => {
        if (!res.confirm) return
        wx.removeStorageSync(store.KEYS.PRACTICE)
        wx.removeStorageSync(store.KEYS.EXAM)
        wx.removeStorageSync(store.KEYS.PROGRESS)
        wx.removeStorageSync(store.KEYS.POOL)
        wx.removeStorageSync(store.KEYS.CHECKIN)
        wx.removeStorageSync(store.KEYS.STATE)
        speech.stop()
        try {
          wx.getFileSystemManager().rmdir({
            dirPath: `${wx.env.USER_DATA_PATH}/records`,
            recursive: true,
            fail() {}
          })
        } catch (e) {}
        this.refresh('all')
        wx.showToast({ title: '已清空', icon: 'none' })
      }
    })
  }
})
