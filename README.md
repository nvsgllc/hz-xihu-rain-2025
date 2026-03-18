# 杭州西湖区 2025 年降水量可视化（Mock）

> Demo 项目：先用模拟数据打通整条链路，未来可接入真实天气 API。

## 项目说明

- 地点：杭州西湖区（近似位置）
- 年份：2025
- 当前数据：**本地生成的模拟数据（Mock）**，仅用于可视化演示，不代表真实气象观测值。
- 图表：
  - 逐日降水折线图（365 天）
  - 按月累计降水柱状图（12 个月）

## 数据结构

数据文件：`data/precipitation-2025.json`

```json
{
  "location": "杭州西湖区",
  "year": 2025,
  "unit": "mm",
  "note": "Mock data generated for visualization demo, not real measurements.",
  "daily": [
    { "date": "2025-01-01", "precip_mm": 3.2 },
    { "date": "2025-01-02", "precip_mm": 0.0 }
    // ... 共 365 条记录
  ]
}
```

未来接入真实历史降水 API 时，只需要：

1. 按同样的数据结构生成一份新的 `precipitation-2025.json` 覆盖原文件；
2. 或者修改前端 `scripts/chart.js` 中的 `DATA_URL`，改为你的 API 端点：

```js
// 现在：
const DATA_URL = './data/precipitation-2025.json';

// 未来示例：
// const DATA_URL = 'https://your-domain.com/api/precipitation?location=hangzhou-xihu&year=2025';
```

## 本地预览

在项目根目录（本文件所在目录）运行任意静态文件服务器，例如：

```bash
# Python 3
python -m http.server 8000
# 或
# npx serve
```

然后访问：`http://localhost:8000/`

## GitHub Pages 部署（通用流程）

1. 创建 Git 仓库并提交：

```bash
git init
git add .
git commit -m "Hangzhou Xihu 2025 precipitation chart (mock)"
```

2. 推送到 GitHub：

```bash
git branch -M main
git remote add origin https://github.com/<你的用户名>/hz-xihu-rain-2025.git
git push -u origin main
```

3. 在 GitHub 仓库页面中：
   - 打开 **Settings → Pages**；
   - Source 选择：`Deploy from a branch`；
   - Branch 选择：`main`，目录：`/ (root)`；
   - 保存后等待几分钟。

4. 页面地址通常为：

```text
https://<你的用户名>.github.io/hz-xihu-rain-2025/
```

---

后续：
- 一旦有真实历史天气 API（例如某气象服务/商业天气服务提供的 2025 年逐日降水），
- 只需将数据转换为本项目所用 JSON 结构，即可直接复用当前前端可视化。
