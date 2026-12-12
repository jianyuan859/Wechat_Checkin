// utils/util.js —— 零散工具函数

function pad(n) {
  return String(n).padStart(2, '0')
}

// 把 Date 格式化成 yyyy-MM-dd，作为练习记录与打卡的日期键
function todayStr(d) {
  const t = d || new Date()
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`
}

function yesterdayStr() {
  return todayStr(new Date(Date.now() - 86400000))
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

// 稳定哈希：同一段文本永远得到同一个数，用来做 mock 评分的基准
function hashCode(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0
  }
  return h
}

// 把 0-100 分映射成等级文案
function scoreLevel(score) {
  if (score >= 90) return { text: '优秀', color: '#16A34A' }
  if (score >= 80) return { text: '良好', color: '#4F46E5' }
  if (score >= 60) return { text: '及格', color: '#F59E0B' }
  return { text: '待提高', color: '#DC2626' }
}

module.exports = { todayStr, yesterdayStr, clamp, hashCode, scoreLevel, pad }
