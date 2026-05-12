# `src/data/` 数据填写指南

> 本目录是整个网站的"内容源"。所有照片、文字、坐标、暗号都在这里硬编码。
> 完整数据规范见 `docs-dev/04-数据模型.md`，本文件是快速速查表。

## 文件清单

| 文件 | 用途 | 必填 |
| --- | --- | --- |
| `couple.js` | 双方称呼、在一起日期、首页主标语 | ★ 必填 |
| `memories.js` | 时间线 + 地图的核心数据 | ★ 必填 |
| `letters.js` | 情书（按解锁日期开放） | 可空 `[]` |
| `songs.js` | "我们的歌"列表 | 可空 `[]` |
| `wishes.js` | 心愿清单默认项 | 可空 `[]` |
| `capsule.js` | 时间胶囊（封存到指定日期才能开） | 可空 `[]` |
| `secret.js` | 暗号彩蛋 | 可空 `[]` |
| `__validate.js` | 开发期数据校验（不需手动改） | — |

## 资源放在哪里

- 照片：`public/photos/`，路径写 `/photos/xxx.jpg`
- 音频：`public/audio/`，路径写 `/audio/xxx.mp3`
- 纹理：`public/textures/`（信纸噪点等，可选）

## 填写顺序建议

1. 先填 `couple.js`（5 分钟）
2. 再填 2~3 条 `memories`（含真实坐标和至少一张照片），网站就能跑起来
3. 后续再补 letters/wishes/songs/capsule/secret

## 常用工具

### 取经纬度

- 高德拾取器：https://lbs.amap.com/tools/picker
- 百度拾取器（注意：百度坐标系是 BD09，需转 WGS84/GCJ02）

### 生成暗号哈希

浏览器 DevTools 控制台粘贴：
```js
const t = '你的暗号';
crypto.subtle.digest('SHA-256', new TextEncoder().encode(t.trim().toLowerCase()))
  .then(b => console.log(Array.from(new Uint8Array(b))
    .map(x => x.toString(16).padStart(2,'0')).join('')))
```

或 Node：
```bash
node -e "console.log(require('crypto').createHash('sha256').update('你的暗号'.trim().toLowerCase()).digest('hex'))"
```

## 最小可运行示例

只要 `couple.js` 有正确 `startAt`，且 `memories.js` 有 ≥ 1 条带 location 的记录，
网站的入口页 + 时间线 + 地图就能跑起来。其余文件可以保持空数组。

## 常见错误

| 现象 | 排查 |
| --- | --- |
| 倒计时显示负数 | `couple.startAt` 是不是写到了未来 |
| 地图标记不显示 | 检查 `location.lng/lat` 是否对调（lng 是经度先） |
| 照片 404 | 路径必须是 `/photos/xxx`（绝对路径），且文件确实在 `public/photos/` |
| 控制台 `[data:secrets] hash 不是 64 位…` | secret.js 里 hash 字段还是占位假值，需要替换 |
| 时间胶囊永远是未开启状态 | `openAt` 写错时区或还没到时间 |
