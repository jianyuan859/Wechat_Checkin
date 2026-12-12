// utils/pool.js —— 洗牌池抽题
// 玩法：把这一阶段的练习句整体洗一遍，按顺序一句一句发给你；
// 一轮用完再重洗，且保证新一轮的第一句不会和上一轮最后一句重复。
// 效果：练多少给多少、练过的短时间内不会重复出现，不需要"每天更新题库"。
const store = require('./store')

function range(n) {
  const a = []
  for (let i = 0; i < n; i++) a.push(i)
  return a
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = arr[i]
    arr[i] = arr[j]
    arr[j] = t
  }
  return arr
}

function keyOf(lang, stageId) {
  return lang + ':' + stageId
}

function readPool(key) {
  const pools = store.read(store.KEYS.POOL, {})
  return { pools, p: pools[key] }
}

// 取下一句的下标
function nextIndex(lang, stageId, total) {
  if (!total) return { index: -1, round: 1, done: 0, total: 0 }

  const key = keyOf(lang, stageId)
  const { pools, p } = readPool(key)
  let pool = p

  if (!pool || pool.total !== total || !Array.isArray(pool.order) || pool.order.length !== total) {
    pool = { total, order: shuffle(range(total)), cursor: 0, round: 1 }
  } else if (pool.cursor >= pool.order.length) {
    const last = pool.order[pool.order.length - 1]
    const next = shuffle(range(total))
    if (total > 1 && next[0] === last) {
      const t = next[0]
      next[0] = next[1]
      next[1] = t
    }
    pool = { total, order: next, cursor: 0, round: (pool.round || 1) + 1 }
  }

  const index = pool.order[pool.cursor]
  pool.cursor += 1
  pools[key] = pool
  store.write(store.KEYS.POOL, pools)

  return { index, round: pool.round, done: pool.cursor, total }
}

function state(lang, stageId) {
  const { p } = readPool(keyOf(lang, stageId))
  if (!p) return { round: 1, done: 0, total: 0 }
  return { round: p.round || 1, done: Math.min(p.cursor, p.total), total: p.total }
}

module.exports = { nextIndex, state }
