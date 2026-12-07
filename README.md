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
