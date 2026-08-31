# L1ghtWave1.github.io — 个人主站

个人学术主站（GitHub Pages 用户站），复用 `lisac-blog` 研报样式。

- 主站：`https://l1ghtwave1.github.io/`（本仓库）
- 项目子站：`https://l1ghtwave1.github.io/lisac-blog/`（独立仓库 `L1ghtWave1/lisac-blog`）

## 结构
```
index.html          首页（Profile Hero + 项目卡片 + 汇报时间线 + 发表）
projects/index.html 项目墙（LiSAC / 嵌入式 / ysyx）
reports/index.html  汇报归档（时间线）
about/index.html    关于 / CV
assets/style.css    复用 lisac-blog 样式
```

## 本地预览
```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 部署
push 到 `main` 自动触发 `.github/workflows/deploy.yml` 部署到 GitHub Pages。
首次需在 GitHub 新建同名仓库 `L1ghtWave1.github.io`（Public），Settings → Pages → Source 选 GitHub Actions。

## 借鉴
- AcademicPages / Minimal Mistakes：侧边名片、发表列表、时间线
- Portfolio dark/light demo：暗色切换、响应式卡片
- lisac-blog：研报排版、KPI、tag 体系
