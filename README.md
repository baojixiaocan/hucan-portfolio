# 胡灿 · 个人作品集

一个本地可跑的单页作品集站点：首页是「拉脸」互动 Hero，作品页收 51 件作品，另有 3 个项目详情页和关于页。

线上地址：https://baojixiaocan.github.io/hucan-portfolio/

> 站点用 hash 路由（`#/work`、`#/p/liying`），因此放在 GitHub Pages 的子路径下不需要 404 回退。
> 部署方式：`npm run build:pages` 产出 `../deploy`，推到 `gh-pages` 分支，Pages 源设为该分支。
> 资源路径全部经过 `src/content.ts` 的 `asset()`，自动带 `BASE_URL`，改仓库名时只需同步 base。


## 跑起来

```bash
npm install
npm run dev -- --port 5174      # 开发，浏览器打开 http://localhost:5174/
npm run build && npm run preview # 生产构建预览
```

## 结构

- `src/Hero.tsx` + `src/face/` — 首页拉脸互动（指针跟随视线、拖拽拉长、松手弹簧回弹、情绪条）
- `src/content.ts` — 51 件作品（slug / 名称 / 文案 / 分类 / 尺寸）、3 个项目、能力、经历、荣誉、联系方式
- `src/pages/` — `Home` / `Work` / `Project` / `About`
- `src/ui.tsx` — hash 路由、Reveal、WorkCard、Lightbox、页头页脚
- `public/works/t` 缩略图（长边 900）· `public/works/f` 大图（长边 1800）
- `public/fonts` 自托管字体：Satoshi（拉丁）+ 思源黑/宋子集（中文）
- `public/files/hucan-resume-2026.pdf` 简历下载

## 改内容时注意

- 文案里出现**新的中文字**要重跑字体子集脚本 `../work/subset.py`，否则新字会回退系统字体。
- 新增作品图片走 `../work/prep.py` 的流程转 WebP，并在 `content.ts` 的 `dims` 里补上原始宽高（缩略图按真实比例排，不裁切）。
- 路由是 hash：`#/`、`#/work?c=ui|product|scent|poster|prop`、`#/p/runrun|liying|dingrui`、`#/about`。

## 已知待补

- 荔影、鼎瑞没有真实过程稿，项目页第二段用同系列实物图代替。
- 电话未公开，只留邮箱 `3288345686@qq.com`。
