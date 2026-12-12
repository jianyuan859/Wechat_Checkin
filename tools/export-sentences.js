// tools/export-sentences.js —— 把题库所有句子导成清单，供 gen-audio.py 合成示范音频
// 用法：node tools/export-sentences.js
const fs = require('fs')
const path = require('path')
const bank = require('../data/bank/index')

const out = []
;['en', 'zh', 'ja'].forEach(code => {
  bank.getStages(code).forEach(stage => {
    ;[...stage.practice, ...stage.exam].forEach(q => {
      out.push({ lang: code, stage: stage.id, id: q.id, text: q.text })
    })
  })
})

const dir = __dirname
fs.writeFileSync(path.join(dir, '_sentences.json'), JSON.stringify(out, null, 2), 'utf8')

const byLang = {}
out.forEach(o => { byLang[o.lang] = (byLang[o.lang] || 0) + 1 })
console.log('导出句子数:', out.length, byLang)
console.log('下一步：python tools/gen-audio.py')
