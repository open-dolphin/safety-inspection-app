# 安全巡检与 7S 目视化识别 Web 应用

🛡️ 基于 AI 图像识别的安全检查与 7S 管理工具

---

## 📱 功能特性

### ✅ 已实现
- 📷 拍照/上传图片（支持多选）
- 🖼️ 图片预览与管理
- 🤖 AI 识别模拟（可对接真实 AI API）
- 🔴 问题点标注
- 📋 问题清单展示
- 💡 整改建议
- 📄 报告预览
- 📋 历史记录

### 🎯 识别场景

**安全检查：**
- 安全帽/安全鞋/反光衣穿戴
- 消防器材状态
- 警示标识缺失
- 通道堵塞
- 电线裸露

**7S 目视化：**
- 整理、整顿、清扫、清洁、素养、安全、节约

---

## 🚀 快速开始

### 安装依赖

```bash
cd /root/.openclaw/workspace/safety-inspection-app
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

---

## 📁 项目结构

```
safety-inspection-app/
├── index.html              # 入口 HTML
├── package.json            # 项目配置
├── vite.config.js          # Vite 配置
├── PRD.md                  # 产品需求文档
├── README.md               # 本文件
└── src/
    ├── main.js             # Vue 入口
    ├── App.vue             # 主应用组件
    └── public/             # 静态资源
```

---

## 🔧 技术栈

- **前端框架：** Vue.js 3
- **UI 组件库：** Element Plus
- **构建工具：** Vite
- **图片标注：** Canvas API
- **PWA 支持：** vite-plugin-pwa
- **PDF 生成：** jsPDF + html2canvas

---

## 📊 下一步开发

### 1. 集成真实 AI 识别 API

可选择的 AI 服务：
- 百度 AI 开放平台（图像识别）
- 阿里云视觉智能
- 腾讯云图像识别
- 自建 YOLOv8 模型

修改 `App.vue` 中的 `startRecognition` 函数，替换模拟数据为真实 API 调用。

### 2. 图片标注优化

- 支持手动添加标注
- 支持拖拽调整标注位置
- 支持多种标注样式

### 3. PDF 报告生成

完善 `downloadPDF` 函数，使用 jsPDF 生成可下载的 PDF 报告。

### 4. 历史记录持久化

使用 localStorage 或 IndexedDB 保存历史记录。

### 5. 用户系统

- 登录/注册
- 多用户支持
- 权限管理

### 6. 数据统计

- 合格率统计
- 问题类型分布
- 趋势分析

---

## 📱 PWA 部署

### 部署到 Vercel（推荐）

1. 安装 Vercel CLI：
```bash
npm i -g vercel
```

2. 部署：
```bash
vercel
```

3. 按提示完成配置

### 部署到 Netlify

1. 构建：
```bash
npm run build
```

2. 将 `dist` 文件夹拖到 Netlify

### 部署到 GitHub Pages

1. 安装 gh-pages：
```bash
npm install -D gh-pages
```

2. 添加脚本到 package.json：
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

3. 部署：
```bash
npm run deploy
```

---

## 📝 使用说明

1. **打开应用** - 浏览器访问部署地址
2. **上传图片** - 点击拍照按钮或拖拽图片
3. **开始识别** - 点击"开始识别"按钮
4. **查看结果** - 查看合格/不合格判断和问题标注
5. **生成报告** - 下载报告或打印

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📄 许可证

MIT License

---

**开发团队：** 内卷团队  
**创建时间：** 2026-03-11  
**版本：** v1.0.0
