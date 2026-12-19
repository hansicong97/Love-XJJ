const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '../dist')
const files = new Set()
let bytes = 0
for (const entry of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
  const full = path.join(entry.parentPath, entry.name)
  const relative = path.relative(root, full).split(path.sep).join('/')
  assert(!entry.isSymbolicLink(), `Unexpected symlink: ${relative}`)
  assert(!/^(src|tests|node_modules|docs-dev|\.git|\.github)(\/|$)/.test(relative),
    `Unexpected project directory: ${relative}`)
  assert(!/^(\.env(\..*)?|CNAME|.*\.map)$/i.test(entry.name), `Unexpected file: ${relative}`)
  if (!entry.isFile()) continue
  const size = fs.statSync(full).size
  if (size > 0) files.add(relative)
  bytes += size
}

assert(files.has('index.html'), 'Missing or empty dist/index.html')
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
const assets = [...html.matchAll(/\b(?:src|href)=["'](\/[^/"'?#][^"'?#]*)/g)].map(m => m[1].slice(1))
assert(assets.some(file => file.endsWith('.js')), 'No local JavaScript entry')
assert(assets.some(file => file.endsWith('.css')), 'No local CSS entry')
for (const file of assets) assert(files.has(file), `Missing or empty asset: ${file}`)
for (const dir of ['Workers', 'ThirdParty', 'Assets', 'Widgets']) {
  assert([...files].some(file => file.startsWith(`cesium/${dir}/`)), `Missing Cesium ${dir}`)
}
console.log(`Pages artifact verified: ${files.size} non-empty files, ${bytes} bytes`)
