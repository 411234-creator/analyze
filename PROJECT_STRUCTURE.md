# 專案檔案清單與結構

## 📦 完整專案結構

```
ai-writing-assistant/
│
├── 📄 README.md                    # 項目主說明書
├── 📄 SETUP.md                     # 詳細設置指南 (最重要！)
├── 📄 config.example.js            # 配置示例和參考
│
├── 🌐 index.html                   # 前端主頁面 (HTML5)
├── 🎨 style.css                    # 樣式表 (響應式設計)
├── ⚙️  script.js                   # 前端邏輯 (JavaScript)
│
└── 🔧 Gas_Backend.js               # Google Apps Script 後端代碼
```

---

## 📄 檔案說明

### 1️⃣ README.md
**用途**: 項目概覽和快速開始

**包含內容**:
- 系統架構圖
- 核心功能列表
- 安全性說明
- Google Sheets 設計
- 常見問題

**使用者應該**:
- 首先閱讀此文件了解整體概念
- 按照「快速開始」部分的步驟進行

---

### 2️⃣ SETUP.md ⭐ **最重要**
**用途**: 完整的逐步部署指南

**包含內容**:
- 第一步: 準備 Google Sheets
- 第二步: 獲取 AI API Key
- 第三步: 部署 GAS 後端
- 第四步: 部署 GitHub Pages
- 第五步: 配置驗證
- 排查常見問題
- 進階配置選項

**使用者應該**:
- **按照此文件的每一步執行**
- 遇到問題時先查看「排查」部分
- 這是部署的核心指南

---

### 3️⃣ config.example.js
**用途**: 配置示例和參考

**包含內容**:
- 完整配置對象示例
- 各個配置項的說明
- 選項列表 (類別、風格、讀者)
- Google Apps Script 配置示例
- 如何使用 ScriptProperties 存儲敏感信息

**使用者應該**:
- 參考此文件了解可配置的選項
- 理解配置結構

---

### 4️⃣ index.html
**用途**: 前端用戶介面

**關鍵特性**:
- HTML5 語義標籤
- 響應式設計 (支援手機、平板、桌面)
- 三個主標籤頁:
  - ✍️ 創作: 主要創作介面
  - 📚 歷史: 歷史記錄瀏覽
  - ⚙️ 設置: API 和個人化設置

**包含內容**:
- 頂部導航欄
- 表單控制元素:
  - 文本輸入框
  - 下拉選擇
  - 文本區域
  - 滑桿 (進階選項)
- 結果顯示區域
- 加載和錯誤狀態
- Toast 通知

**無需修改** (除非自定義 UI)

---

### 5️⃣ style.css
**用途**: 樣式表和響應式設計

**特色**:
- CSS 變數用於顏色和間距
- 深色模式支持 (媒體查詢)
- 響應式佈局 (mobile-first)
- 動畫和過渡
- 打印樣式

**按設備支持**:
- 🖥️ 桌面: 雙欄佈局
- 📱 手機: 單欄垂直佈局

**可自定義**:
```css
:root {
    --primary-color: #3b82f6;      /* 改變主色調 */
    --secondary-color: #f59e0b;
    /* ... 更多變數 */
}
```

---

### 6️⃣ script.js
**用途**: 前端 JavaScript 邏輯

**核心功能**:
1. **初始化和配置**
   - 從本地存儲加載設置
   - 綁定事件監聽器

2. **表單處理**
   - 收集和驗證用戶輸入
   - 字數計數監聽

3. **AI 內容生成**
   - 構建提示詞 (prompt)
   - 調用 GAS 後端
   - 顯示加載和錯誤狀態

4. **結果管理**
   - 顯示生成的內容
   - 複製到剪貼板
   - 導出為 .txt 或 .md

5. **雲端存儲**
   - 保存到 Google Sheets
   - 本地草稿備份

6. **歷史管理**
   - 從本地/Sheets 加載歷史
   - 搜索和篩選
   - 刪除歷史記錄

7. **設置管理**
   - 保存 GAS URL
   - 深色模式切換
   - 自動保存選項

**重要變數**:
```javascript
CONFIG.GAS_URL        // 後端 URL
CONFIG.SHEET_ID       // Sheets ID
window.currentResult  // 當前生成的結果
```

**修改建議**:
- 修改 `buildPrompt()` 自定義提示詞
- 修改 CATEGORIES、TONES、AUDIENCES 添加選項

---

### 7️⃣ Gas_Backend.js ⭐ **需要配置**
**用途**: Google Apps Script 後端 (伺服器端邏輯)

**核心功能**:
1. **API 請求處理**
   - `doPost()`: 處理 POST 請求
   - `doGet()`: 健康檢查

2. **AI 調用**
   - `callOpenAI()`: OpenAI API 調用
   - `callGemini()`: Google Gemini API 調用

3. **數據存儲**
   - `handleSaveRequest()`: 保存到 Google Sheets
   - `handleGetHistoryRequest()`: 讀取歷史

4. **工具函數**
   - `createResponse()`: 統一 JSON 回應

**必需配置 (在部署前修改)**:
```javascript
const SHEET_ID = 'YOUR_GOOGLE_SHEETS_ID';      // 必填
const OPENAI_API_KEY = 'sk-YOUR_KEY';          // 選填 (如果用 OpenAI)
const GEMINI_API_KEY = 'YOUR_GEMINI_KEY';      // 選填 (如果用 Gemini)
const AI_SERVICE = 'openai';                   // 'openai' 或 'gemini'
```

**部署步驟**:
1. 訪問 script.google.com
2. 新增項目
3. 複製此文件的全部代碼
4. 修改配置變數
5. 部署為 Web App (執行: 任何人)
6. 複製 Web App URL 到 script.js

---

## 🔄 檔案之間的關係

```
index.html (前端UI)
    ↓
script.js (前端邏輯)
    ↓ (fetch POST)
GAS_Backend.js (後端)
    ↓ (API 調用)
OpenAI / Gemini (AI 服務)
    ↓
返回生成的文本
    ↓
Google Sheets (存儲數據)
```

---

## 🚀 使用流程

1. **用戶訪問 GitHub Pages URL**
   - 載入 `index.html`
   - 加載 `style.css` (樣式)
   - 加載 `script.js` (邏輯)

2. **用戶填寫表單**
   - `script.js` 驗證輸入

3. **用戶點擊「開始創作」**
   - `script.js` 構建 prompt
   - 發送 POST 請求到 GAS_Backend.js

4. **GAS 後端處理**
   - `Gas_Backend.js` 接收請求
   - 呼叫 OpenAI 或 Gemini API
   - 返回生成的文本

5. **前端顯示結果**
   - `script.js` 接收響應
   - 更新 `index.html` 的結果區域

6. **用戶保存**
   - `script.js` 再次 POST 到 GAS
   - `Gas_Backend.js` 寫入 Google Sheets

---

## ✅ 檔案檢查清單

部署前確認:

- [ ] `index.html` - 包含所有表單和結果區域
- [ ] `style.css` - 美觀的響應式設計
- [ ] `script.js` - 完整的前端邏輯和事件處理
- [ ] `Gas_Backend.js` - 已配置 SHEET_ID 和 API_KEY
- [ ] `README.md` - 項目概覽
- [ ] `SETUP.md` - 詳細的部署指南
- [ ] `config.example.js` - 配置示例參考

---

## 📋 快速參考

### 修改提示詞

編輯 `script.js` 的 `buildPrompt()` 函數

### 修改樣式

編輯 `style.css` 的 `:root` CSS 變數

### 新增類別選項

編輯 `index.html` 的 `<select id="category">` 並更新 `script.js`

### 更新後端代碼

1. 編輯 `Gas_Backend.js`
2. 在 Google Apps Script 編輯器中粘貼
3. 保存並重新部署

### 配置 API Key

編輯 `Gas_Backend.js` 的配置區域，填入實際的 API Key 和 Sheet ID

---

**祝你部署順利！🚀**
