# 开发进度追踪

> 基于 `docs-dev/15-开发流程与里程碑.md` 的任务清单
> 每次完成子任务后在此标注，不修改计划原文

---

## M0 · 前置任务 ✅ 完成

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 0.1 | 引入字体（修改 `public/index.html`） | ✅ | Google Fonts: Noto Serif SC + Caveat |
| 0.2 | 新建 `src/assets/less/variables.less` | ✅ | 颜色/字体/间距/断点/阴影全部定义 |
| 0.3 | 新建 `src/assets/less/transitions.less` | ✅ | fade + slide-up 两种过渡 |
| 0.4 | 新建 `src/utils/storage.js` | ✅ | 已存在并符合规范（get/set/remove/clearAll） |
| 0.5 | `src/data/` 目录骨架就绪 | ✅ | couple/memories/letters/songs/wishes/capsule/secret 全部存在 |
| 0.6 | `src/components/icons/` 图标 | ✅ | 11 个 SVG 图标全部创建 |
| 0.7 | `src/components/common/` 通用组件 | ✅ | AppButton / AppCard / PageHeader / EmptyState / Countdown / CounterBlock / TogetherCounter |
| 0.7 | `src/components/layout/` 布局组件 | ✅ | AppShell |
| 0.8 | `src/router/index.js` 改写 | ✅ | 11 个路由全部懒加载 |
| 0.9 | `App.vue` 包裹 transition | ✅ | fade 过渡，router-view 带 key |
| 0.10 | 引入 `marked` + `dompurify` | ✅ | npm i 完成 |

---

## M1 · 入口与基础导航 🟡 进行中

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 1.1 | `Heart.vue` 改造（文档 05 §3.2） | ✅ | 移除点击淡出、移除 lettuce 路由、canvas 铺满、pointer-events none |
| 1.2 | `HomeView.vue` 改写（文档 05） | ✅ | AppShell hideNav、TogetherCounter、fadeUp 动画 |
| 1.3 | `TogetherCounter` + `CounterBlock`（文档 06） | ✅ | Options API 版，绑定 couple.startAt |
| 1.4 | 5 个 view 显示 PageHeader + "建设中" | ✅ | Timeline/Globe/Album/Letters/Song/Wishes/Capsule/Secret/LetterDetail |
| 1.5 | 移动端底部导航 `<AppNav>` 组件 | ✅ | 底部 4 个主入口 + "更多"浮层，含音乐/心愿/时间胶囊 |

**完成判定**：手机端打开 `/`，能看到心形粒子 + 倒计时 + 按钮跳转，导航可在 5 个页面间穿梭。

---

## M2 · 时间线地图（核心 GIS 体验）

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 2.1 | `npm i leaflet leaflet.markercluster` | ✅ | 已安装 |
| 2.2 | `memories.js` 填入至少 5 条数据 | ✅ | 已 17 条，含 travel + route |
| 2.3 | 实现 `TimelineRail.vue`（文档 08 §4） | ✅ | 含线性渐变 + IntersectionObserver 预留 |
| 2.4 | 实现 `TimelineMap.vue`（文档 08 §5） | ✅ | CartoDB Dark Matter 底图、标记聚类、路线弧线 |
| 2.5 | 实现 `MemoryDrawer.vue` + marked 渲染 | ✅ | 抽屉 + markdown + 照片轮播 |
| 2.6 | `TimelineView.vue` 组合 + 响应式布局 | ✅ | 桌面双栏 / 移动端上下 |
| 2.7 | 移动端粘性地图 + 时间线滚动联动 | ✅ | sticky map + flyTo |

**完成判定**：点击时间线某记忆 → 地图飞到位置 + 标记放大 + 抽屉可打开。

---

## M3 · 时光相册 ✅ 完成

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 3.1 | 准备至少 8 张照片放 `public/photos/` | ✅ | 27张SVG占位图（真实照片替换即可）|
| 3.2 | `PhotoGrid` + `PhotoCard` | ✅ | 1:1 网格 + hover效果 + error fallback |
| 3.3 | `LightboxOverlay` 含键盘/手势 | ✅ | ESC/方向键/滑动切换 + 预加载 |
| 3.4 | `AlbumView` 年份分组 | ✅ | 按年份降序 + PageHeader |

---

## M4 · Cesium 足迹地球 ✅ 完成

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 4.1 | `npm i cesium`，配置 `vue.config.js` | ✅ | vue.config.js含CopyPlugin+resolve.fallback |
| 4.2 | `GlobeView.vue` 初始化 viewer + 自动旋转 | ✅ | CartoDB底图+自动旋转+拖拽停止 |
| 4.3 | 渲染光柱实体 + 弧线 | ✅ | 光柱+发光大圆航线 |
| 4.4 | "按时间播放"功能 | ✅ | 依次飞向每个记忆位置 |
| 4.5 | 点击实体打开抽屉（复用 MemoryDrawer） | ✅ | LEFT_CLICK handler |
| 4.6 | WebGL 降级提示 | ✅ | supportsWebgl检测+降级页 |

---

## M5 · 情书 + 时间胶囊 ✅ 完成

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 5.1 | `letters.js` 写至少 2 封信 | ✅ | 已 4 封（1已解锁，3未解锁）|
| 5.2 | `LettersView` + `LetterEnvelope` | ✅ | 信封卡片+未解锁模糊+倒计时 |
| 5.3 | `LetterDetailView` 打字机+信纸样式 | ✅ | 纯文本逐字渲染+跳过按钮 |
| 5.4 | `capsule.js`+`CapsuleView`+开启动画 | ✅ | 已4个胶囊数据 |
| 5.4 | `capsule.js` + `CapsuleView` + 开启动画 | ✅ | 摇晃动画 + localStorage持久化 + 3种状态 |

---

## M6 · 我们的歌 ✅ 完成

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 6.1 | `songs.js` + 至少 1 首歌音频 | ✅ | 已 2 首 |
| 6.2 | Vuex `audio` 模块 | ✅ | namespaced，play/pause/toggle |
| 6.3 | `GlobalAudio.vue` 挂到 App.vue | ✅ | 常驻不销毁，watch playing/volume |
| 6.4 | `SongView.vue` 含旋转封面、歌词同步、进度条 | ✅ | 旋转封面+歌词高亮滚动+seek+音量 |

---

## M7 · 心愿清单 + 暗号彩蛋 ✅ 完成

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 7.1 | Vuex `wishes` 模块 | ✅ | namespaced，含 localStorage 合并 |
| 7.2 | `WishesView` + 进度环 + 庆祝 | ✅ | ProgressRing + Celebration + WishItem |
| 7.3 | `secret.js`（先用占位 hash） + `SecretView` | ✅ | SHA-256验证 + 抖动动画 + localStorage持久化 |
| 7.4 | 入口页连击 5 次跳转 `/secret` | ✅ | 点击名字5次+pulse动画+1500ms重置 |

---

## M8 · 收尾

| # | 任务 | 状态 | 备注 |
|---|------|------|------|
| 8.1 | 完整移动端走查 | ⬜ | |
| 8.2 | Lighthouse Performance ≥ 80 | ⬜ | |
| 8.3 | 部署到 GitHub Pages | ⬜ | |
| 8.4 | 对照文档 18 验收清单逐项打勾 | ⬜ | |

---

**图例**：✅ 完成 · 🟡 进行中 · ⬜ 未开始