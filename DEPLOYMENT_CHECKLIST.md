# ✅ 部署檢查清單

使用此清單確保所有步驟都已完成。

---

## 📋 第一階段：準備工作

### 帳號和 API 配置

- [ ] 擁有 Google 帳號
- [ ] 擁有 GitHub 帳號
- [ ] 獲取 OpenAI API Key
  - 或
- [ ] 獲取 Google Gemini API Key
- [ ] 記下 API Key (暫時存在安全位置)

---

## 📋 第二階段：建立資料庫 (Google Sheets)

- [ ] 訪問 https://sheets.google.com
- [ ] 建立新試算表
- [ ] 重命名為 "AI 寫作助手資料庫" (或喜歡的名稱)
- [ ] 記下 Sheets ID
  - 從 URL 中提取: `/d/[SHEET_ID]/edit`
- [ ] 驗證: 在地址欄可以看到你的 Sheets ID

```
Sheets ID 範例:
1q2w3e4r5t6y7u8i9o0p1a2s3d4f5g6h
```

---

## 📋 第三階段：部署 Google Apps Script

### 複製 Gas_Backend.js

- [ ] 打開 [Gas_Backend.js](./Gas_Backend.js)
- [ ] 全選並複製整個內容 (Ctrl+A, Ctrl+C)
- [ ] 訪問 https://script.google.com
- [ ] 點擊「新增項目」
- [ ] 刪除預設的 `myFunction() {}` 代碼
- [ ] 粘貼 Gas_Backend.js 的代碼

### 配置變數

- [ ] 找到「配置區域」部分 (大約第 10-40 行)
- [ ] 修改 `SHEET_ID` = 你的 Sheets ID
  ```javascript
  const SHEET_ID = '1q2w3e4r5t6y7u8i9o0p';
  ```

- [ ] 選擇 AI 服務
  ```javascript
  const AI_SERVICE = 'openai';  // 或 'gemini'
  ```

- [ ] 填入 API Key
  ```javascript
  // OpenAI
  const OPENAI_API_KEY = 'sk-proj-你的实际key';
  
  // 或 Gemini
  const GEMINI_API_KEY = '你的gemini_key';
  ```

### 驗證配置

- [ ] 檢查所有3個參數都已填入正確的值
- [ ] 沒有 `YOUR_` 字樣留在代碼中
- [ ] API Key 格式正確

### 保存和部署

- [ ] 點擊「保存」(Ctrl+S)
- [ ] 點擊「部署」按鈕 (右上方)
- [ ] 點擊「新增部署」
- [ ] 選擇類型：**Web 應用**
- [ ] 執行對象：**我**
- [ ] 允許執行的用戶：**任何人** ✅ (非常重要！)
- [ ] 點擊「部署」
- [ ] 點擊「授權此應用」
- [ ] 複製 Web App URL
  ```
  https://script.google.com/macros/d/[YOUR_LONG_ID]/userweb/exec
  ```

### 測試 GAS 部署

- [ ] 訪問你複製的 Web App URL (不加 /exec)
- [ ] 應該看到頁面顯示「✅ AI 寫作助手後端已部署」
- [ ] 檢查「配置狀態」下的所有項目是否正確

```
✅ 預期看到:
- AI 服務: openai (或 gemini)
- Sheet ID: 1q2w3e4r...
- OpenAI 配置: ✅ 已配置 (或 ❌ 未配置，如果你用 Gemini 則可以)
```

---

## 📋 第四階段：部署前端 (GitHub Pages)

### 建立 GitHub 倉庫

- [ ] 訪問 https://github.com/new
- [ ] 登錄 GitHub 帳號
- [ ] 倉庫名稱：
  - 方案A (推薦): `你的用戶名.github.io`
  - 方案B: `ai-writing-assistant`
- [ ] 描述 (可選): "AI 靈感寫作助手"
- [ ] Public ✅ (必須勾選)
- [ ] Initialize with README: ❌ (暫不勾選)
- [ ] 點擊「Create repository」

### 上傳檔案

選擇一種方法：

#### 方法 A: 直接上傳 (推薦新手)

- [ ] 在新倉庫頁面，點擊「Add file」→「Upload files」
- [ ] 上傳以下檔案 (6 個):
  - [ ] `index.html`
  - [ ] `style.css`
  - [ ] `script.js`
  - [ ] `README.md`
  - [ ] `SETUP.md`
  - [ ] `QUICKSTART.md`
- [ ] 點擊「Commit changes」

#### 方法 B: 使用 Git (推薦開發者)

```bash
# 1. 克隆倉庫
git clone https://github.com/你的用戶名/倉庫名.git
cd 倉庫名

# 2. 複製這些檔案到目錄:
# index.html, style.css, script.js, README.md, SETUP.md, QUICKSTART.md

# 3. 提交
git add .
git commit -m "Initial commit: AI Writing Assistant"
git push -u origin main
```

- [ ] 確認所有檔案都已上傳到 GitHub

### 啟用 GitHub Pages

- [ ] 進入倉庫的「Settings」
- [ ] 左側選擇「Pages」
- [ ] Source: 選擇「Deploy from a branch」
- [ ] Branch: 選擇「main」
- [ ] Folder: 選擇「/ (root)」
- [ ] 點擊「Save」
- [ ] 等待 1-2 分鐘
- [ ] 看到訊息: "Your site is published at https://你的url"

### 驗證 GitHub Pages 是否工作

- [ ] 訪問你的 GitHub Pages URL
- [ ] 應該看到「AI 靈感寫作助手」的主頁
- [ ] 檢查所有頁面都能加載 (導航、表單、設置等)

---

## 📋 第五階段：配置前端

### 方法 A: 通過設置頁面 (推薦)

- [ ] 訪問你的 GitHub Pages URL
- [ ] 點擊右上方的「⚙️ 設置」標籤
- [ ] 在「GAS Web App URL」欄位中填入你的 GAS URL
  ```
  https://script.google.com/macros/d/.../userweb/exec
  ```
- [ ] 點擊「💾 保存設置」
- [ ] 看到「✅ 設置已保存」提示

### 方法 B: 編輯代碼 (進階)

- [ ] 在 GitHub 上打開 `script.js`
- [ ] 找到第 16 行: `GAS_URL: localStorage.getItem...`
- [ ] 點擊編輯
- [ ] 替換 `YOUR_GAS_ID` 為你的實際 GAS Web App URL
- [ ] 提交更改

### 驗證配置

- [ ] 點擊「✍️ 創作」標籤
- [ ] 觀察表單是否正常顯示

---

## 📋 第六階段：完整功能測試

### 測試文本生成

- [ ] 填寫表單:
  - 主題: "如何學習編程" (或任何你想的主題)
  - 類別: 選擇一個
  - 風格: 選擇一個
  - 讀者: 選擇一個
  - 其他: 可選填
- [ ] 點擊「🚀 開始創作」
- [ ] 應該看到「AI 正在為你創作中...」的加載動畫
- [ ] 等待 5-30 秒 (取決於 API 速度)
- [ ] 應該看到生成的文章內容

### 測試導出功能

- [ ] 點擊「📋 複製」按鈕
- [ ] 檢查是否複製到剪貼板
- [ ] 點擊「📥 下載為文本」按鈕
- [ ] 檢查是否下載 .txt 檔案
- [ ] 點擊「📝 下載為 Markdown」按鈕
- [ ] 檢查是否下載 .md 檔案

### 測試雲端保存

- [ ] 點擊「☁️ 保存到雲端」按鈕
- [ ] 應該看到「✅ 已保存到雲端 Google Sheets」
- [ ] 訪問你的 Google Sheets
- [ ] 應該看到新的一行數據:
  - 時間戳、類別、主題、風格等欄位都有值
  - 「內容」欄位包含生成的完整文章

### 測試歷史功能

- [ ] 點擊「📚 歷史」標籤
- [ ] 應該看到之前保存的文章列表
- [ ] 點擊任意文章可以查看和編輯
- [ ] 測試搜索功能
- [ ] 測試下載按鈕

---

## ✅ 最終驗證清單

### 系統核心功能

- [ ] ✅ 前端頁面正常加載
- [ ] ✅ GAS 後端能正確部署
- [ ] ✅ AI API 調用成功
- [ ] ✅ 數據正確保存到 Google Sheets
- [ ] ✅ 歷史記錄能正確加載

### 用戶體驗

- [ ] ✅ 所有表單欄位都能輸入
- [ ] ✅ AI 生成的內容質量可接受
- [ ] ✅ 頁面加載速度滿意
- [ ] ✅ 響應式設計在手機上工作正常
- [ ] ✅ 所有按鈕和連結都能點擊

### 安全性

- [ ] ✅ API Key 不在前端代碼中
- [ ] ✅ API Key 不在 GitHub 上暴露
- [ ] ✅ GAS Web App 權限設置為「任何人」
- [ ] ✅ Google Sheets 只有本人可以訪問

---

## 🎉 完成！

如果所有項目都已勾選 ✅，那麼你的 **AI 靈感寫作助手** 已經完全部署！

### 下一步

1. **分享給朋友** - 分享你的 GitHub Pages URL
2. **自定義外觀** - 編輯 CSS 修改顏色和字體
3. **優化提示詞** - 編輯 script.js 改進 AI 生成的質量
4. **監控使用** - 定期檢查 Google Sheets 的數據增長

---

## 🆘 遇到問題？

### 如果卡在某一步

1. 查看 **SETUP.md** 的詳細說明
2. 檢查瀏覽器控制台 (F12) 中的錯誤信息
3. 驗證所有配置都正確填入

### 常見問題

| 問題 | 解決方案 |
|------|--------|
| "GAS 調用失敗" | 檢查 GAS URL 是否正確，確保權限設為「任何人」 |
| "API Key 錯誤" | 驗證 API Key 是否正確複製，檢查帳戶額度 |
| "無法保存到 Sheets" | 檢查 SHEET_ID 是否正確，確保 Sheet 名稱為「Sheet1」 |
| "GitHub Pages 404" | 等待 1-2 分鐘，檢查 Pages 設置是否正確 |

---

## 📚 文檔參考

遇到問題時，查看這些文檔：

- 📖 [README.md](./README.md) - 功能概覽
- 📖 [SETUP.md](./SETUP.md) - 詳細部署指南
- 📖 [QUICKSTART.md](./QUICKSTART.md) - 快速開始版本
- 📖 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - 檔案說明

---

**祝部署順利！🚀**
