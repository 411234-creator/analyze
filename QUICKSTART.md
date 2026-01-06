# ⚡ 快速開始指南 (5 分鐘版本)

如果你已經有 Google 帳號和 GitHub 帳號，按照這個簡化流程快速部署。

---

## 📌 準備工作

- ✅ Google 帳號
- ✅ GitHub 帳號
- ✅ OpenAI 或 Google Gemini API Key

---

## ⏱️ 5 分鐘快速部署

### 1️⃣ 獲取 API Key (1 分鐘)

**選擇其中一個:**

#### OpenAI (推薦)
```
1. 訪問 https://platform.openai.com/api-keys
2. 建立新 API Key
3. 複製 Key (格式: sk-...)
```

#### Google Gemini (免費)
```
1. 訪問 https://aistudio.google.com/app/apikey
2. 點擊 Get API Key
3. 複製 Key
```

### 2️⃣ 建立 Google Sheets (1 分鐘)

```
1. 訪問 https://sheets.google.com
2. 新增試算表
3. 複製 URL 中的 ID: /d/[THIS_IS_ID]/edit
```

### 3️⃣ 部署 Google Apps Script (2 分鐘)

```
1. 訪問 https://script.google.com
2. 新增項目
3. 複製 Gas_Backend.js 的全部代碼
4. 粘貼到編輯器
5. 修改配置:
   - SHEET_ID = 你的 Sheets ID
   - OPENAI_API_KEY = 你的 API Key (或 GEMINI_API_KEY)
6. 保存 → 部署 → Web App
7. 選擇: 執行對象 = 我, 允許訪問 = 任何人
8. 複製 Web App URL
```

### 4️⃣ 部署到 GitHub Pages (1 分鐘)

```
1. 訪問 https://github.com/new
2. 建立公開倉庫: username.github.io
3. 上傳這些文件:
   - index.html
   - style.css
   - script.js
   - README.md
4. 進入 Settings → Pages
5. 選擇 Deploy from: main 分支
6. 訪問 https://username.github.io
```

### 5️⃣ 配置前端 (即時)

選擇一種方法:

#### 方法 A: 通過設置頁面 (推薦新手)
```
1. 訪問你的網站
2. 點擊 ⚙️ 設置
3. 填入 GAS Web App URL
4. 點擊保存
```

#### 方法 B: 編輯代碼 (推薦高手)
```
1. 編輯 GitHub 上的 script.js
2. 找到第 16 行: GAS_URL: '...'
3. 替換為你的實際 GAS Web App URL
4. 提交更改
```

---

## ✅ 驗證

1. 訪問你的 GitHub Pages URL
2. 填寫表單 (例如: 主題 = "如何學習編程")
3. 點擊 **開始創作**
4. 應該看到 AI 生成的文章
5. 點擊 **保存到雲端**
6. 訪問你的 Google Sheets，應該看到新行

---

## 🎉 完成！

你現在有一個完整的 AI 寫作助手！

### 下一步:
- 邀請朋友使用
- 自定義樣式 (編輯 `style.css`)
- 修改提示詞 (編輯 `script.js` 的 `buildPrompt()`)

### 遇到問題?
👉 查看 **SETUP.md** 的「常見問題排查」部分

---

## 📊 系統架構簡圖

```
你的瀏覽器
    ↓
GitHub Pages (index.html + style.css + script.js)
    ↓ (發送 AI 請求)
Google Apps Script (後端)
    ↓ (調用 API)
OpenAI / Gemini (生成文字)
    ↓ (返回文字)
Google Sheets (儲存文章)
```

---

## 💡 重點提示

✅ **請務必:**
- 保管好你的 API Key (不要上傳到 GitHub)
- API Key 只存放在 Google Apps Script 中
- 啟用 GAS 的「任何人可執行」權限

❌ **千萬不要:**
- 將 API Key 寫在 index.html 或 script.js 中
- 直接在 GitHub 上提交 API Key
- 公開你的 SHEET_ID 或 GAS URL (除非想要公開)

---

## 📞 需要幫助?

1. 檢查瀏覽器控制台 (F12) 的錯誤信息
2. 查看 SETUP.md 的詳細說明
3. 驗證 GAS 的 Web App 是否正確部署

---

**祝你快樂創作！✨**
