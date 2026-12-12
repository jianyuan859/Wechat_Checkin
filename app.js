// app.js —— 小程序入口
const store = require('./utils/store')

App({
  globalData: {
    lang: '',
    native: ''
  },

  onLaunch() {
    this.globalData.lang = store.getLang()
    this.globalData.native = store.getNative()
  }
})
