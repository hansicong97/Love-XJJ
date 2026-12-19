/**
 * 开发期数据校验
 * --------------------------------------------------------------
 * 仅在 NODE_ENV=development 时由 main.js 主动调用。
 * 生产构建中也会被打包，但不会自动执行（main.js 包了 if 判断）。
 *
 * 校验失败只打印 console.error，不抛出，不阻塞应用启动。
 */

import { memories } from './memories'
import { letters } from './letters'
import { capsules } from './capsule'
import { defaultWishes } from './wishes'
import { secrets } from './secret'
import { songs } from './songs'

function logError(scope, msg, ctx) {
  // eslint-disable-next-line no-console
  console.error(`[data:${scope}] ${msg}`, ctx ?? '')
}

function checkUniqueIds(scope, list) {
  const seen = new Set()
  list.forEach(item => {
    if (!item.id) return logError(scope, '缺少 id', item)
    if (seen.has(item.id)) logError(scope, `id 重复: ${item.id}`, item)
    seen.add(item.id)
  })
}

function checkIsoDate(scope, value, fieldName, ctx) {
  if (!value) return
  const t = Date.parse(value)
  if (Number.isNaN(t)) logError(scope, `${fieldName} 不是合法日期: ${value}`, ctx)
}

function checkLngLat(scope, loc, ctx) {
  if (!loc) return logError(scope, '缺少 location', ctx)
  if (typeof loc.lng !== 'number' || typeof loc.lat !== 'number') {
    return logError(scope, 'location.lng/lat 必须是 number', ctx)
  }
  if (loc.lng < -180 || loc.lng > 180) logError(scope, 'lng 越界', ctx)
  if (loc.lat <  -90 || loc.lat >  90) logError(scope, 'lat 越界', ctx)
}

function checkPhotoPath(scope, photos, ctx) {
  if (!photos) return
  photos.forEach(p => {
    if (!p.startsWith('/')) {
      logError(scope, `photo 路径建议以 / 开头: ${p}`, ctx)
    }
  })
}

export function validateData() {
  // memories
  checkUniqueIds('memories', memories)
  memories.forEach(m => {
    checkIsoDate('memories', m.date, 'date', m)
    checkIsoDate('memories', m.endDate, 'endDate', m)
    checkLngLat('memories', m.location, m)
    if (m.route) m.route.forEach((p, i) =>
      checkLngLat('memories.route[' + i + ']', p, m))
    checkPhotoPath('memories', m.photos, m)
  })

  // letters
  checkUniqueIds('letters', letters)
  letters.forEach(l => {
    checkIsoDate('letters', l.date, 'date', l)
    checkIsoDate('letters', l.unlockAt, 'unlockAt', l)
  })

  // capsules
  checkUniqueIds('capsules', capsules)
  capsules.forEach(c => {
    checkIsoDate('capsules', c.createdAt, 'createdAt', c)
    checkIsoDate('capsules', c.openAt, 'openAt', c)
  })

  // wishes
  checkUniqueIds('wishes', defaultWishes)

  // secrets
  checkUniqueIds('secrets', secrets)
  secrets.forEach(s => {
    if (!/^[a-f0-9]{64}$/.test(s.hash || '')) {
      logError('secrets', `hash 不是 64 位十六进制 sha256（占位假值会被识别）`, s)
    }
  })

  // songs
  checkUniqueIds('songs', songs)
}
