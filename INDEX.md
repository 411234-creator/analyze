# 📑 專案文檔索引

歡迎使用 **AI 靈感寫作助手**！請根據你的需求選擇相應的文檔。

---

## 🚀 新手入門

### 我想快速了解這個項目
👉 **[README.md](./README.md)** (5 分鐘)
- 系統架構概覽
- 核心功能介紹
- 快速開始指南
- 常見問題

### 我想 5 分鐘內完成部署
👉 **[QUICKSTART.md](./QUICKSTART.md)** (5 分鐘)
- 簡化的部署流程
- 關鍵步驟提示
- 最後的驗證方法

---

## 📋 詳細部署指南

### 我想逐步完成所有配置
👉 **[SETUP.md](./SETUP.md)** (20 分鐘) ⭐ **最重要**
- 第一步：準備 Google Sheets
- 第二步：獲取 AI API Key
- 第三步：部署 Google Apps Script
- 第四步：部署到 GitHub Pages
- 第五步：完整配置檢查
- 常見問題排查

### 我需要一份部署清單確保沒有遺漏
👉 **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)**
- 分階段的檢查項目
- 每一步的驗證方法
- 故障排查指南

---

## 📚 技術文檔

### 我想了解每個檔案的作用
👉 **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)**
- 11 個檔案的詳細說明
- 檔案之間的關係
- 修改指南

### 我想了解完整的項目總結
👉 **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)**
- 系統架構圖
- 技術棧詳解
- 自定義範例
- 後續更新計劃

### 我想參考配置示例
👉 **[config.example.js](./config.example.js)**
- 完整配置對象
- 所有選項列表
- GAS 配置示例

---

## 💻 程式代碼檔案

### 前端 HTML 結構
📄 **[index.html](./index.html)**
- HTML5 語義標籤
- 三個主要標籤頁 (創作、歷史、設置)
- 完整的表單控制元素

### 前端樣式表
🎨 **[style.css](./style.css)**
- CSS 變數主題系統
- 響應式設計 (Flexbox/Grid)
- 深色模式支持
- 動畫和過渡效果

### 前端 JavaScript 邏輯
⚙️ **[script.js](./script.js)**
- 表單驗證和數據收集
- AI 內容生成邏輯
- GAS API 調用
- 歷史記錄管理
- 本地存儲功能

### 後端 Google Apps Script
🔧 **[Gas_Backend.js](./Gas_Backend.js)**
- OpenAI / Gemini API 調用
- Google Sheets 數據操作
- Web App 路由處理
- 安全的 API Key 管理

---

## 🎯 按需求查找文檔

### 場景 1: "我是新手，想完整學習"
1. 先看 README.md (快速了解)
2. 再看 QUICKSTART.md (快速上手)
3. 遇到問題查 SETUP.md (詳細指南)

### 場景 2: "我想立即部署，不需要多餘信息"
1. 直接看 QUICKSTART.md
2. 按步驟執行
3. 遇到問題查 DEPLOYMENT_CHECKLIST.md

### 場景 3: "我要修改代碼以符合自己的需求"
1. 先看 PROJECT_STRUCTURE.md (了解檔案)
2. 查看相應的代碼檔案說明
3. 參考 PROJECT_SUMMARY.md 的自定義範例

### 場景 4: "我遇到了問題"
1. 查看 SETUP.md 的「常見問題排查」
2. 查看 DEPLOYMENT_CHECKLIST.md
3. 檢查瀏覽器控制台 (F12) 的錯誤信息

---

## 📊 文檔地圖

```
README.md (概覽)
    ↓
QUICKSTART.md (快速上手)
    ↓
SETUP.md (詳細步驟) ⭐
    ↓
DEPLOYMENT_CHECKLIST.md (驗證檢查)
    ↓
PROJECT_STRUCTURE.md (技術細節)
PROJECT_SUMMARY.md (完整總結)
```

---

## 🔍 快速查找表

| 我想... | 查看 |
|--------|------|
| 了解這個項目是什麼 | README.md |
| 快速開始部署 | QUICKSTART.md |
| 逐步完成所有配置 | SETUP.md |
| 檢查我的部署 | DEPLOYMENT_CHECKLIST.md |
| 了解每個檔案 | PROJECT_STRUCTURE.md |
| 看完整的介紹 | PROJECT_SUMMARY.md |
| 修改 CSS 主題色 | style.css 的 `:root` 變數 |
| 修改 AI 提示詞 | script.js 的 `buildPrompt()` |
| 修改後端配置 | Gas_Backend.js 的「配置區域」 |
| 添加新的表單欄位 | index.html + script.js |
| 參考配置示例 | config.example.js |

---

## 💡 提示

### 第一次使用？
- 建議按順序閱讀: README → QUICKSTART → SETUP
- 邊讀邊跟著步驟執行

### 已經部署完成？
- 保存 SETUP.md 以備後用
- 查看 PROJECT_SUMMARY.md 的自定義範例

### 遇到問題？
1. 查看 SETUP.md 的排查部分
2. 檢查 DEPLOYMENT_CHECKLIST.md
3. 查看代碼註釋了解原理

---

## 📞 各文檔的用途一覽

| 文檔名 | 用途 | 閱讀時間 | 必讀 |
|------|------|--------|------|
| README.md | 項目概覽和功能 | 5 分 | ✅ |
| QUICKSTART.md | 快速開始指南 | 5 分 | ✅ |
| SETUP.md | 詳細部署步驟 | 20 分 | ✅⭐ |
| DEPLOYMENT_CHECKLIST.md | 部署驗證清單 | 10 分 | ✅ |
| PROJECT_STRUCTURE.md | 檔案結構說明 | 10 分 | 推薦 |
| PROJECT_SUMMARY.md | 完整項目總結 | 10 分 | 參考 |
| config.example.js | 配置示例 | 5 分 | 參考 |
| 代碼檔案 (html/css/js) | 程式代碼 | 自定 | 按需 |

---

## 🌟 推薦的閱讀流程

### 完整流程 (推薦給完全新手)
```
1. README.md          - 了解項目 (5 分)
2. QUICKSTART.md      - 了解部署流程 (5 分)
3. SETUP.md           - 逐步部署 (20 分)
4. DEPLOYMENT_CHECKLIST.md - 驗證每一步 (10 分)
5. PROJECT_STRUCTURE.md - 了解代碼結構 (10 分)
總計: ~50 分鐘
```

### 快速流程 (推薦給經驗豐富的開發者)
```
1. QUICKSTART.md      - 了解流程 (5 分)
2. SETUP.md           - 按步驟部署 (15 分)
3. 測試功能         - 驗證系統 (10 分)
總計: ~30 分鐘
```

### 疑難解答流程
```
1. 遇到問題
2. 查看 SETUP.md 的「常見問題排查」
3. 查看 DEPLOYMENT_CHECKLIST.md
4. 查看相應的代碼檔案說明
5. 檢查瀏覽器控制台錯誤信息
```

---

## 🎓 學習資源

### 官方文檔
- [OpenAI API 文檔](https://platform.openai.com/docs/)
- [Google Gemini 文檔](https://ai.google.dev/)
- [Google Apps Script 文檔](https://developers.google.com/apps-script)
- [GitHub Pages 文檔](https://docs.github.com/en/pages)

### 本項目提供的文檔
- 本索引文件 (您現在正在閱讀)
- 11 份詳細的說明文檔
- 完整的代碼註釋

---

## ✨ 現在就開始

**新手推薦:** 先讀 [README.md](./README.md) → [QUICKSTART.md](./QUICKSTART.md) → [SETUP.md](./SETUP.md)

**經驗者推薦:** 直接看 [QUICKSTART.md](./QUICKSTART.md) 快速上手

**遇到問題:** 查看 [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) 和 [SETUP.md](./SETUP.md#常見問題排查)

---

**祝你使用愉快！✨**

*最後更新: 2026年1月6日*
