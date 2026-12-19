# Love-XJJ

[访问站点](https://xn--l4tn7ma.xn--6qq986b3xl/#/) · [查看发布记录](https://github.com/hansicong97/Love-XJJ/actions/workflows/pages.yml)

Vue 3 静态站。这个版本在同一仓库开发、构建并通过 GitHub Actions 发布到 GitHub Pages。只提交源码、静态素材、测试、锁文件和配置。`dist/` 只作为 Pages 发布包使用。

## 本地开发

使用 [.nvmrc](.nvmrc) 指定的 Node.js 24 和 npm。在项目根目录运行

~~~sh
npm ci
npm run serve
~~~

提交前执行与 CI 相同的检查

~~~sh
npm run test:unit -- --ci --runInBand
npm run build
npm run check:dist
~~~

- `src/` 包含页面、组件、路由、Vuex 与[内容数据](src/data/README.md)。
- `public/` 中的文件会直接进入部署包。公开仓的提交历史和静态站发送到浏览器的数据都可被读取。请勿放入密钥、私密信件或不宜公开的照片与坐标。
- `tests/unit/` 包含单元测试。`scripts/check-dist.cjs` 检查入口、脚本、样式、Cesium 资源目录和不应发布的文件。它不验证音频播放、图片解码或地图渲染。

## 发布

首次切换前，停用所有仍会向本仓库 `main` 推送构建文件的旧工作流。确认没有待执行或正在执行的旧任务。在 [Settings → Pages](https://github.com/hansicong97/Love-XJJ/settings/pages) 中把 Source 设为 **GitHub Actions**，保留现有自定义域名和 Enforce HTTPS，部署环境 `github-pages` 仅允许 `main`。

[Pages 工作流](.github/workflows/pages.yml) 对指向 `main` 的 PR 执行安装、单测、构建和产物检查。合入 `main` 后自动部署，纯 Markdown 推送跳过。也可在 Actions → Pages → Run workflow 选择 `main` 手动发布。构建任务只读仓库，部署任务使用 GitHub 临时授权，无需配置个人令牌。

发布前核对 Pages 模式、域名及 HTTPS。部署后通过公网比对 `index.html` 的 SHA-256。若仅最后一步失败，部署可能已完成，先核实页面和缓存，再决定是否重新发布。不应只按 HTTP 200 判断版本。

## 路由与回滚

继续使用 `/#/`、`/#/timeline` 等哈希地址。照片、音频、Cesium 资源采用域名根路径。改为 `github.io/Love-XJJ/` 子路径时，需要同步调整构建基础路径、媒体地址和 Cesium 路径。当前域名由 Pages 设置管理，构建无需 `CNAME` 文件。

常规回滚时，在源码分支上撤销有问题的改动，合并到 `main` 后通过同一流程重建。若首次迁移失败，应使用迁移前最后成功部署的静态快照恢复，切勿直接把含源码的分支根目录设为发布目录。
