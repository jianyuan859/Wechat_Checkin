// data/bank/index.js —— 题库入口，页面只从这里取数据
const banks = {
  en: require('./en'),
  zh: require('./zh'),
  ja: require('./ja')
}

function getBank(lang) {
  return banks[lang] || null
}

function getStages(lang) {
  const b = getBank(lang)
  return b ? b.stages : []
}

function getStage(lang, stageId) {
  return getStages(lang).find(s => s.id === stageId) || null
}

// 译文规则：
// 1. 母语和练习语种相同时不显示译文；
// 2. 优先取母语对应的译文；
// 3. 缺译文时按 英语 → 中文 → 日语 兜底，都有才显示，绝不错配成别的语言。
function getTranslation(item, nativeLang, targetLang) {
  if (!item || !item.tr || nativeLang === targetLang) return ''
  const tr = item.tr
  if (tr[nativeLang]) return tr[nativeLang]
  return tr.en || tr.zh || tr.ja || ''
}

module.exports = { getBank, getStages, getStage, getTranslation }
