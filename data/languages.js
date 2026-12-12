// data/languages.js —— 支持的语种清单
// 只放能做发音标准度评测的语种，冷门小语种一律不进来（评测接口不支持）
const LANGUAGES = [
  {
    code: 'en',
    name: '英语',
    nativeName: 'English',
    flag: 'EN',
    accent: '#4F46E5',
    desc: '从日常问候到观点表达，10 个阶段'
  },
  {
    code: 'zh',
    name: '普通话',
    nativeName: '中文',
    flag: 'ZH',
    accent: '#DC2626',
    desc: '声调与语流，10 个阶段'
  },
  {
    code: 'ja',
    name: '日语',
    nativeName: '日本語',
    flag: 'JA',
    accent: '#0EA5E9',
    desc: '五十音后的日常会话，10 个阶段'
  }
]
const NATIVE_OPTIONS = [
  { code: 'zh', name: '中文' },
  { code: 'en', name: 'English' },
  { code: 'ja', name: '日本語' }
]

function getLanguage(code) {
  return LANGUAGES.find(l => l.code === code) || LANGUAGES[0]
}

module.exports = { LANGUAGES, NATIVE_OPTIONS, getLanguage }
