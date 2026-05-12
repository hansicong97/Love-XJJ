# 更新日志

> 格式：`## YYYY-MM-DD` + 子任务列表，追加在文件顶部

---

## 2026-05-12

### M0 前置任务（全部完成）

- **0.1** 字体引入 → 在 `public/index.html` 中添加 Google Fonts（Noto Serif SC + Caveat）
- **0.2** `src/assets/less/variables.less` → 创建完整变量文件（颜色/梯度/字号/间距/断点/阴影/easing）
- **0.3** `src/assets/less/transitions.less` → 创建 fade + slide-up 过渡
- **0.4** `src/utils/storage.js` → 确认已存在并符合规范（无需修改）
- **0.5** `src/data/` → 确认 7 个数据文件已就绪（couple/memories/letters/songs/wishes/capsule/secret）
- **0.6** `src/components/icons/` → 创建 11 个 SVG 图标组件
- **0.7** `src/components/common/` → 创建 8 个通用组件（AppButton / AppCard / PageHeader / EmptyState / Countdown / CounterBlock / TogetherCounter）
- **0.7** `src/components/layout/` → 创建 AppShell 布局组件
- **0.8** `src/router/index.js` → 重写路由表，11 个路由懒加载，9 个 view 占位文件创建
- **0.9** `src/App.vue` → 改写为 router-view + fade transition + 全局样式引入
- **0.10** 依赖安装 → `npm i marked dompurify`（style-resources-loader 同步安装并配置）

**技术修复**：Node.js v24 导致 `node_modules` 中多个 JS 文件以空字节开头，删除后重新 `npm install` 解决。

---

## 2026-05-12

### M1.1 Heart.vue 改造（完成）

- **1.1** `src/components/canvas/Heart.vue` → 移除 `@click="clearHeart()"` 点击淡出逻辑
- 移除 `L.Router` 第三方路由跳转（原用于离开动画）
- 将 `div#flow-heart` 改为组件内管理，`canvas` 由 JS 动态创建追加
- 外层包裹 `.heart-canvas`，`position: absolute; inset: 0; pointer-events: none`
- 暴露 `opacity` prop（默认 0.9）控制与背景的混合强度
- 保留 `L.FX.fadeIn` 3秒淡入动画和 32 粒子心形数学模型

### M1.2 HomeView.vue 改写（完成）

- 重写 `src/views/HomeView.vue`，不再使用 AppShell（入口页无导航）
- 使用 `position: relative` + 心形 canvas 铺满背景（z-index:1）+ 文字覆盖层（z-index:2）
- `TogetherCounter` 绑定 `couple.startAt` 实时显示在一起天数
- 文字动画：`fadeUp` keyframes，name/motto/cta 三层延迟叠加
- 移动端响应式：小于 480px 时字体降为 48px