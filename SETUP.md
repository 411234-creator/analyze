# 📋 詳細設置指南

本文檔提供了部署 **AI 靈感寫作助手** 系統的逐步說明。

---

## 第一步：準備 Google Sheets（資料庫）

### 1.1 創建 Google 試算表

1. 訪問 [Google Sheets](https://sheets.google.com/)
2. 點擊 **建立新試算表**
3. 命名為 `AI 寫作助手資料庫` (或任何你喜歡的名稱)
4. 記下試算表的 **URL 中的 ID**，例如：
   ```
   https://docs.google.com/spreadsheets/d/1q2w3e4r5t6y7u8i9o0p/edit#gid=0
   ```
   ID 是：`1q2w3e4r5t6y7u8i9o0p`

### 1.2 設置 Sheet 欄位

Google Sheets 會自動在首次保存時創建欄位，但你也可以提前設置。

**預期的欄位 (A 到 J 列):**

| 欄位 | 說明 |
|-----|------|
| A - ID | UUID (自動生成) |
| B - 時間戳 | ISO 時間戳 |
| C - 類別 | 文章類型 |
| D - 主題 | 用戶輸入 |
| E - 風格 | 寫作風格 |
| F - 讀者 | 目標讀者 |
| G - 關鍵字 | 關鍵字 |
| H - 標題 | AI 生成的標題 |
| I - 內容 | AI 生成的完整內容 |
| J - 創建時間 | 人類可讀的時間 |

---

## 第二步：獲取 AI API Key

### 2.1 選擇 AI 服務

你需要至少選擇一個：

#### **選項 A: OpenAI (推薦)**

1. 訪問 [OpenAI Platform](https://platform.openai.com/)
2. 登錄或創建帳戶
3. 點擊右上角 → **API keys**
4. 點擊 **Create new secret key**
5. 複製你的 API Key (格式: `sk-...`)
6. ⚠️ **安全提示**: 妥善保管此 Key，不要上傳到 GitHub

**定價信息:**
- 免費額度: $5 (3 個月有效)
- 使用後按量付費 (通常很便宜)
- GPT-3.5-Turbo: $0.0005 / 1K tokens

#### **選項 B: Google Gemini (免費)**

1. 訪問 [Google AI Studio](https://aistudio.google.com/app/apikey)
2. 點擊 **Get API Key**
3. 複製 API Key
4. 這個 Key 可以免費使用 (有配額限制)

---

## 第三步：部署 Google Apps Script 後端

### 3.1 創建 GAS 項目

1. 訪問 [Google Apps Script](https://script.google.com/)
2. 點擊 **新增項目**
3. 命名為 `AI 寫作助手後端`
4. 在編輯器中，刪除預設的 `function myFunction() {}` 代碼

### 3.2 複製後端代碼

1. 打開 [Gas_Backend.js](./Gas_Backend.js)
2. **全選並複製** 整個文件內容
3. 粘貼到 GAS 編輯器

### 3.3 配置 GAS 代碼

在 GAS 編輯器中，找到**配置區域**的以下變數，進行編輯：

```javascript
// ========================================
// 配置區域 - 需要修改這些值
// ========================================

// 你的 Google Sheets ID (第一步中獲得)
const SHEET_ID = '1q2w3e4r5t6y7u8i9o0p';

// Sheet 的名稱 (預設為 "Sheet1")
const SHEET_NAME = 'Sheet1';

// 選擇 AI 服務: 'openai' 或 'gemini'
const AI_SERVICE = 'openai';  // 改為 'gemini' 如果你想用 Gemini

// OpenAI API Key (如果使用 OpenAI)
const OPENAI_API_KEY = 'sk-YOUR_OPENAI_API_KEY';

// Google Gemini API Key (如果使用 Gemini)
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
```

**填入你的具體值後，代碼應該看起來像:**

```javascript
const SHEET_ID = '1abcdef2ghijkl3mnopqr';
const AI_SERVICE = 'openai';
const OPENAI_API_KEY = 'sk-proj-abc123def456ghi789jkl';
```

### 3.4 保存並部署

1. 點擊 **保存** (或 Ctrl+S)
2. 點擊 **部署** 按鈕 (右上方)
3. 點擊 **新增部署**
4. **選擇類型**: Web 應用
5. **執行對象**: 我
6. **允許執行的用戶**: 任何人 ✅ (非常重要！)
7. 點擊 **部署**
8. 會看到警告信息，點擊 **授權此應用**
9. **複製** Web App URL，格式為：
   ```
   https://script.google.com/macros/d/YOUR_LONG_ID/userweb/exec
   ```

### 3.5 驗證 GAS 部署

1. 訪問你剛才複製的 Web App URL
2. 應該看到一個頁面顯示 "✅ AI 寫作助手後端已部署"
3. 檢查配置狀態是否都正常

---

## 第四步：部署前端（GitHub Pages）

### 4.1 創建 GitHub 倉庫

1. 訪問 [GitHub](https://github.com/)
2. 登錄你的帳戶
3. 點擊 **New repository**
4. **Repository name**: 
   - 如果你想要 `https://username.github.io` 形式: 命名為 `username.github.io`
   - 否則可以命名為 `ai-writing-assistant`
5. **Description**: 選填，例如 "AI 靈感寫作助手"
6. **Public**: ✅ (必須公開)
7. ❌ **Initialize with README**: 暫不勾選
8. 點擊 **Create repository**

### 4.2 上傳項目文件

#### **方法一: 使用 Git (推薦)**

```bash
# 1. 克隆倉庫
git clone https://github.com/your-username/repository-name.git
cd repository-name

# 2. 複製項目文件到目錄
# 複製以下文件到資料夾:
# - index.html
# - style.css
# - script.js
# - README.md

# 3. 提交並推送
git add .
git commit -m "Initial commit: AI Writing Assistant"
git push -u origin main
```

#### **方法二: 直接上傳到網頁**

1. 在 GitHub 倉庫頁面，點擊 **Add file** → **Upload files**
2. 選擇以下文件並上傳:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. 點擊 **Commit changes**

### 4.3 配置前端代碼

在 GitHub 上編輯 `script.js`：

1. 打開 `script.js`
2. 找到第 16 行左右的代碼：
   ```javascript
   const CONFIG = {
       GAS_URL: localStorage.getItem('gasUrl') || 'https://script.google.com/macros/d/YOUR_GAS_ID/userweb/exec',
   ```
3. 替換 `YOUR_GAS_ID` 為你的實際 GAS Web App URL
4. 點擊 **Edit** 並修改
5. 提交更改 (或通過設置頁面配置)

### 4.4 啟用 GitHub Pages

1. 進入倉庫的 **Settings**
2. 左側選擇 **Pages**
3. **Source**: 選擇 **Deploy from a branch**
4. **Branch**: 選擇 **main** (或你的分支)
5. **Folder**: 選擇 **/ (root)**
6. 點擊 **Save**
7. 等待幾秒鐘，頁面會顯示:
   ```
   Your site is published at https://your-username.github.io
   ```

### 4.5 訪問你的應用

1. 訪問提示中的 URL
2. 應該看到 "AI 靈感寫作助手" 的主頁
3. 點擊 **設置** 標籤，填入你的 GAS URL
4. 或直接使用應用

---

## 第五步：完整配置檢查

### 5.1 驗證清單

- [ ] Google Sheets 已創建，ID 記錄下來
- [ ] AI API Key 已獲取 (OpenAI 或 Gemini)
- [ ] GAS 代碼已配置 SHEET_ID 和 API_KEY
- [ ] GAS 已部署為 Web App (執行對象: 任何人)
- [ ] GAS Web App URL 已複製
- [ ] GitHub 倉庫已創建 (公開)
- [ ] 項目文件已上傳到 GitHub
- [ ] GitHub Pages 已啟用
- [ ] 前端 script.js 已配置 GAS_URL

### 5.2 一鍵測試

1. 訪問你的 GitHub Pages URL
2. 進入 **設置** 標籤
3. 確認 GAS URL 已填入
4. 回到 **創作** 標籤
5. 填入表單信息
6. 點擊 **開始創作**
7. 應該看到 AI 生成的文章
8. 點擊 **保存到雲端**
9. 檢查 Google Sheets 是否有新行數據

---

## 常見問題排查

### ❌ "GAS 調用失敗"

**原因**: GAS URL 配置錯誤或 GAS 權限不對

**解決方案**:
1. 檢查 GAS_URL 是否正確複製
2. 確保 GAS 部署時選擇了 **任何人** 可執行
3. 查看瀏覽器 F12 控制台，檢查具體錯誤信息

### ❌ "未能生成內容"

**原因**: API Key 錯誤或配額已用完

**解決方案**:
1. 檢查 API Key 是否正確
2. 檢查 OpenAI/Gemini 帳戶的額度
3. 確認選擇的 AI 服務 (`AI_SERVICE`) 與配置相符

### ❌ "無法保存到 Google Sheets"

**原因**: SHEET_ID 錯誤或未授權

**解決方案**:
1. 檢查 SHEET_ID 是否正確
2. 確保 GAS 帳戶有權訪問該 Sheets
3. 檢查 Sheet 名稱是否為 "Sheet1" (或修改代碼)

### ❌ "GitHub Pages 顯示 404"

**原因**: Pages 未啟用或分支錯誤

**解決方案**:
1. 進入 Settings → Pages
2. 確認 Source 已設置
3. 確認分支為 main
4. 等待 1-2 分鐘，GitHub 需要時間構建

---

## 進階配置

### 修改 AI 提示詞

編輯 `script.js` 中的 `buildPrompt()` 函數，自定義 prompt 格式。

### 自定義 CSS 樣式

編輯 `style.css` 修改顏色、字體等:

```css
:root {
    --primary-color: #3b82f6;  /* 改變主色調 */
    --secondary-color: #f59e0b;
}
```

### 新增輸入欄位

1. 在 `index.html` 中新增表單元素
2. 在 `script.js` 的 `collectInputs()` 中新增處理
3. 在 `buildPrompt()` 中整合新欄位

---

## 安全建議

✅ **推薦做法**:
- API Key 存放在 GAS 中，不暴露於前端
- 使用環境變數或 GAS 的 ScriptProperties
- 定期檢查 API 額度使用情況

❌ **千萬不要**:
- 將 API Key 直接寫在 HTML/JS 中
- 上傳包含 API Key 的代碼到 GitHub
- 公開分享你的 SHEET_ID 或 GAS URL

---

## 後續維護

### 監控 API 使用

1. **OpenAI**: 訪問 [Usage](https://platform.openai.com/account/usage/overview)
2. **Gemini**: 訪問 [Google Cloud Console](https://console.cloud.google.com/)

### 更新 GAS 代碼

如果你發現 bug 或想添加新功能：

1. 編輯 GAS 代碼
2. 保存並點擊 **部署** → **管理部署**
3. 選擇現有部署並點擊 **編輯** 或 **創建新部署**

### 備份數據

定期導出 Google Sheets:
1. 打開 Sheets
2. **File** → **Download** → **CSV**

---

## 支持資源

- [OpenAI 文檔](https://platform.openai.com/docs/)
- [Google Gemini 文檔](https://ai.google.dev/)
- [Google Apps Script 文檔](https://developers.google.com/apps-script)
- [GitHub Pages 文檔](https://docs.github.com/en/pages)

---

**祝你使用愉快！如有問題，歡迎提出。**
