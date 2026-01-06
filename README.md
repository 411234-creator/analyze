# AI 靈感寫作助手 - 完整軟體系統

一個結合 **GitHub Pages**、**Google Apps Script** 和 **Google Sheets** 的免費 AI 寫作輔助平台。

## 📋 系統概覽

```
前端 (GitHub Pages)
        ↓ fetch API
Google Apps Script (後端)
        ↓ API 調用
OpenAI / Google Gemini (AI)
        ↓
Google Sheets (資料庫)
```

### 系統特點
- ✅ **完全免費** - 不需要任何服務器租賃成本
- ✅ **安全可靠** - API Key 隱藏在 GAS 後端，不暴露於前端
- ✅ **雲端同步** - 自動保存所有創作到 Google Sheets
- ✅ **多格式支持** - 支援小說、新聞、散文等多種寫作風格
- ✅ **即時預覽** - 實時查看 AI 生成的內容
- ✅ **歷史管理** - 隨時查閱過去的創作記錄

## 🚀 快速開始

### 前置準備

1. **Google 帳號** - 用於創建 Google Sheets 和部署 GAS
2. **GitHub 帳號** - 用於託管前端代碼
3. **AI API Key** - 選擇 OpenAI 或 Google Gemini
   - OpenAI: https://platform.openai.com/api-keys
   - Google Gemini: https://aistudio.google.com/app/apikey

### 步驟一：部署 Google Apps Script 後端

1. 訪問 [Google Apps Script](https://script.google.com/)
2. 創建新項目，項目名稱為 `AI 寫作助手後端`
3. 複製 `Gas_Backend.js` 中的所有代碼到 GAS 編輯器
4. 替換以下配置：
   - `SHEET_ID`: 你的 Google 試算表 ID
   - `AI_API_KEY`: 你的 AI API 密鑰
   - `AI_SERVICE`: 選擇 'openai' 或 'gemini'
5. 點擊 **部署** → **新增部署** → 類型選 **Web 應用**
6. 執行對象選 **我**，允許訪問選 **任何人**
7. 複製部署後的 Web 應用 URL

### 步驟二：配置前端

1. 編輯 `script.js`，找到以下行：
   ```javascript
   const GAS_URL = 'https://script.google.com/macros/d/YOUR_GAS_ID/userweb/exec';
   ```
   替換為你的 GAS Web 應用 URL

2. 編輯 `index.html`，確認標題和相關信息無誤

### 步驟三：部署到 GitHub Pages

1. 在 GitHub 創建新倉庫 `your-username.github.io` 或 `ai-writing-assistant`
2. 上傳以下文件到倉庫：
   - `index.html`
   - `style.css`
   - `script.js`
3. 啟用 GitHub Pages：倉庫設置 → Pages → 選擇部署分支為 `main`
4. 訪問 `https://your-username.github.io` 使用你的應用

## 📁 項目結構

```
ai-writing-assistant/
├── README.md              # 項目說明書（本文件）
├── SETUP.md               # 詳細設置指南
├── index.html             # 前端 HTML 主頁面
├── style.css              # CSS 樣式表
├── script.js              # 前端 JavaScript 邏輯
├── Gas_Backend.js         # Google Apps Script 後端代碼
└── config.example.js      # 配置示例（複製此文件配置你的 API）
```

## 💻 功能介紹

### 1. **多樣化輸入模板**
- 文章主題
- 寫作風格（幽默、正式、創意、冷靜等）
- 目標讀者
- 字數要求
- 關鍵字

### 2. **AI 文本生成**
- 實時調用 OpenAI 或 Google Gemini API
- 支援自定義 AI 參數（溫度、最大 token 等）
- 流暢的用戶體驗，顯示加載動畫

### 3. **雲端存儲**
- 自動或手動保存到 Google Sheets
- 記錄生成時間、參數、標題和內容
- 支援編輯和管理保存的文章

### 4. **歷史瀏覽**
- 從 Google Sheets 加載所有歷史記錄
- 搜索和篩選功能
- 一鍵複製或導出內容

### 5. **數據導出**
- 支援複製到剪貼板
- 支援下載為 `.txt` 文件
- 支援下載為 `.md` 文件

## 🔒 安全性

### API Key 保護
- ❌ **不要**將 API Key 放在 JavaScript 代碼中
- ✅ **應該**將 API Key 存放在 Google Apps Script
- ✅ 前端通過 GAS Web App 調用 API，GAS 隱藏真實的 API Key

### CORS 配置
- GAS Web App 自動處理 CORS
- 配置為「任何人皆可執行」以允許從 GitHub Pages 調用

### 數據隱私
- 所有數據存儲在用戶自己的 Google Sheets
- 應用本身不存儲任何數據
- 用戶對自己的數據擁有完全控制權

## 📊 Google Sheets 設計

建議創建一個 Google 試算表，包含以下欄位：

| 欄位 | 類型 | 說明 |
|------|------|------|
| ID | 文本 | UUID 或時間戳 (自動生成) |
| 時間戳 | 日期時間 | 文章生成時間 |
| 類別 | 文本 | 文章類型 (小說/新聞/散文等) |
| 主題 | 文本 | 用戶輸入的主題 |
| 風格 | 文本 | 寫作風格 |
| 讀者 | 文本 | 目標讀者 |
| 參數 | 文本 | 完整的 JSON 參數 |
| 標題 | 文本 | AI 生成的標題 |
| 內容 | 文本 | AI 生成的完整文章 (最多 50,000 字) |
| 修改時間 | 日期時間 | 最後修改時間 |

## 🎨 自定義指南

### 修改主題色

編輯 `style.css`：
```css
:root {
  --primary-color: #2563eb;  /* 改變主色調 */
  --secondary-color: #1e40af;
  --accent-color: #3b82f6;
  --text-color: #1f2937;
  --bg-color: #ffffff;
}
```

### 修改 AI 提示詞

編輯 `script.js` 中的 `buildPrompt()` 函數：
```javascript
function buildPrompt(inputData) {
  // 自定義你的 prompt 模板
  return `根據以下參數生成文章：
    主題: ${inputData.topic}
    風格: ${inputData.tone}
    ...
  `;
}
```

### 新增輸入欄位

1. 在 `index.html` 中新增 input 元素
2. 在 `script.js` 的 `collectInputs()` 中新增處理邏輯
3. 在 `buildPrompt()` 中整合新欄位

## 🐛 常見問題

### Q: 無法調用 GAS API
A: 確保：
1. GAS 已部署為 Web App
2. 執行對象為「我」
3. 允許訪問設為「任何人」
4. 前端 `GAS_URL` 配置正確

### Q: Google Sheets 顯示錯誤
A: 檢查：
1. `SHEET_ID` 配置是否正確
2. Sheet 名稱是否為「Sheet1」（或修改代碼中的名稱）
3. 是否有足夠的編輯權限

### Q: API 額度超限
A: 
1. 檢查 API 使用額度
2. 考慮增加或更改 AI 服務提供商
3. 設置更小的 `max_tokens` 值

## 📞 支持與反饋

- 遇到問題？檢查 `SETUP.md` 詳細指南
- 查看瀏覽器控制台 (F12) 中的錯誤信息
- 確保所有配置信息正確填入

## 📄 許可證

本項目基於 MIT 許可證發布，可自由使用和修改。

---

**建議閱讀** [SETUP.md](./SETUP.md) 獲取更詳細的設置步驟。
