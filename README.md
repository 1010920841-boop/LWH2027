# LWH2027 · 李汶翰个人网站

这是 LWH2027 的独立发布版本。网站使用原生 HTML、CSS 和 JavaScript，字体、作品、头像视频和简历均使用仓库内的相对路径。

## 本地预览

直接打开 `index.html`，或在仓库根目录运行 `python3 -m http.server 8080`，访问 <http://localhost:8080/>。

## 内容维护

- `index.html`：首页、个人简介、教育、实习、项目卡片、获奖、技能及作品。
- `script.js`：实习和项目详情、阅读进度条。
- `edition.css`：本版主要视觉样式，加载在 `styles.css`、`refined.css` 之后。
- `carousel.js`：项目卡片从右往左循环滚动，支持拖动、暂停与键盘操作。
- `assets/`：图片、字体、视频和 `resume.pdf`。

## 发布

GitHub Pages 使用 `main` 分支的根目录。保留 `.nojekyll` 即可直接发布静态文件。
