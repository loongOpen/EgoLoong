# EgoLoong 主页维护说明

## 本地预览

直接打开 `docs/index.html`。转发离线版时保留整个 `docs` 目录，视频和插图都通过相对路径加载。网页默认英文，右上角可切换中文。首屏静音循环，正文视频点击播放。

## 论文与样例链接

在 `src/paper.mdx` 顶部修改 `paperUrl` 和 `sampleUrl`，分别设置首屏 Paper 和 Sample 按钮的目标地址。两个按钮均在新标签页打开对应的 GitHub Release。修改后运行 `npm run build`。

## 更新页面

使用 Node.js 24，在项目根目录运行以下命令。

```sh
npm install
npm run dev
```

修改 `src/paper.mdx` 中的正文和图注，同时更新中英文。首屏、页面导航及中文标题在 `src/pages/index.astro`，版式在 `src/styles/global.css`，交互逻辑在 `src/ui.js`。替换图片后在 MDX 中同步修改宽高，替换视频时同时更新同名 JPG 封面。

运行 `npm run build` 后，构建脚本将新页面复制到 `docs/index.html`，并保留媒体文件。运行 `npm run preview` 检查发布版本。若只修改构建后的 HTML，下次构建时这些修改会被覆盖。

## 素材对应关系

| 页面位置 | 文稿插图 | 原视频 | 网页视频 |
| --- | --- | --- | --- |
| 首屏 | — | 回放_机_内_真人同步.mp4 | hero.mp4 |
| 2.1 | 图 1 | — | — |
| 2.2 | 图 2 | 标定.mp4 | calibration.mp4 |
| 2.3 | 图 3 | 双手骨架.mp4 | hands.mp4 |
| 2.4 | 图 4 | 数据平台_黑.mp4 | processing.mp4 |
| 2.5 | 图 5 | 真机回放_六视角同步.mp4 | replay.mp4 |

## GitHub Pages 发布

将解压后的项目目录内容放在目标仓库根目录，包含隐藏的 `.github` 文件夹。较大的视频建议通过 Git 或 GitHub Desktop 提交。请核对目标仓库名称和可公开范围。

在目标仓库的 **Settings → Pages → Source** 选择 **GitHub Actions**。推送到 `main` 后，工作流将构建并发布 `docs` 目录。也可在 **Actions → Publish EgoLoong** 手动运行。部署完成后，从工作流的部署结果打开实际网址，检查视频、语言切换和图像加载。

根目录的 `README.md` 是仓库介绍，`docs/index.html` 是带视频背景的 GitHub Pages 主页。原始 Word 文稿、模板仓库历史和原始视频没有打入发布包。
