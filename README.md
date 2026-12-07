# 好日子往前走

《好日子往前走》互动棋盘网页，项目名 `haorizixiangqianzou`。沿着家电棋盘体验 1984、1999、2012 年的客厅、机会事件、商店广告与家庭故事。

在线体验：<https://kyues529-code.github.io/haorizixiangqianzou/>

## 本地预览

无需安装依赖或构建。在项目根目录运行：

```sh
python3 -m http.server 8000
```

打开 <http://localhost:8000>。剧情及广告视频需要通过 HTTP 服务加载，建议使用现代浏览器。首次声音和视频播放可能需要点击页面。

## 目录

```text
index.html              网页入口
src/game.js             游戏配置、三圈路线与交互
src/styles.css          样式与响应式布局
src/video-preloader.js  下一段剧情的静默预加载
scripts/faststart.py    不转码的 MP4 索引前置工具
tests/                  预加载策略与容器完整性测试
assets/icons/           图标与棋子
assets/shop/            家电图片与广告视频
assets/music/           年代背景音乐
assets/sfx/             交互音效
assets/images/          页面图片与背景
assets/audio/           其他音频
assets/video/           片头与家庭剧情视频
  story/                各圈家庭故事与片尾
docs/                  开发规格、事件文案、资源清单
```

## GitHub Pages 发布

仓库 Settings → Pages → Build and deployment，选择 **Deploy from a branch**，分支 **main**、目录 **/(root)**，保存后等待部署完成。

## 维护说明

以桌面 lyh 文件夹的 `12.5 最新.html` 为源版本整理。内嵌资源按原字节拆出；CSS 和 JavaScript 独立维护，所有网址使用相对路径，支持 GitHub Pages 项目子目录。

原项目依赖的家庭故事视频已随站点归档。桌面的原始素材、尚未使用素材、旧 1996 年演示项目和压缩包保留在原文件夹，不重复加入发布仓库。没有附加开源许可证；素材权利沿用原项目约定。

开发规格中的历史路径和占位描述来自交接文档，当前实际运行入口以本 README 和 `src/` 为准。资源清单 `docs/asset-manifest.json` 记录从最新单文件中拆出的文件及 SHA-256。

## 视频加载

视频保持原分辨率、码率、音轨和媒体数据，不压缩、不重新编码。普通 MP4 的播放索引已前置；`docs/video-container-report.json` 保存与原版本的媒体哈希核对记录。拆出的资源清单保留 `source_sha256`（原始文件）及当前 `sha256`，索引调整只改变容器结构。

播放剧情时，当前视频至少已缓冲 12 秒（或剩余部分已缓冲完毕）后，才在脱离页面的隐藏视频节点中准备下一段。一次只准备一段；当前视频缺数据、拖动进度、开始广告或退出回看时取消后台预加载。切换时直接复用已缓冲节点，无新增缓冲提示。预加载受浏览器和网络策略影响，不保证网络较差时完全无停顿。

运行检查：

```sh
node --test tests/*.test.cjs
python3 -m unittest discover -s tests -p 'test_*.py'
python3 scripts/faststart.py . --check
```

本地服务启动后打开 `/tests/browser.html`，点击「运行浏览器检查」，可验证真实视频播放、隐藏预加载、播放器交接、进度拖动、回看清理和视频元数据。此测试只在测试 iframe 中加速、静音并模拟回看状态，不改变存储的视频或正常游戏。
