/**
 * AI 靈感寫作助手 - Google Apps Script 後端
 * 
 * 部署步驟:
 * 1. 訪問 https://script.google.com/
 * 2. 創建新項目
 * 3. 複製此代碼到編輯器
 * 4. 修改下方的配置變數
 * 5. 部署為 Web App (執行對象: 我, 允許訪問: 任何人)
 * 6. 複製 Web App URL 到前端 script.js
 */

// ========================================
// 配置區域 - 需要修改這些值
// ========================================

// 你的 Google Sheets ID
// 從 https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID 複製 ID
const SHEET_ID = 'YOUR_GOOGLE_SHEETS_ID';

// Sheet 的名稱 (預設為 "Sheet1")
const SHEET_NAME = 'Sheet1';

// 選擇 AI 服務: 'openai' 或 'gemini'
const AI_SERVICE = 'openai';

// OpenAI API Key (如果使用 OpenAI)
// 從 https://platform.openai.com/api-keys 獲取
const OPENAI_API_KEY = 'sk-YOUR_OPENAI_API_KEY';

// OpenAI 模型
const OPENAI_MODEL = 'gpt-3.5-turbo';

// Google Gemini API Key (如果使用 Gemini)
// 從 https://aistudio.google.com/app/apikey 獲取
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';

// Google Gemini 模型
const GEMINI_MODEL = 'gemini-pro';

// ========================================
// 主要處理函數
// ========================================

/**
 * 處理來自前端的 POST 請求
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;

    if (action === 'generate') {
      return handleGenerateRequest(data.payload);
    } else if (action === 'save') {
      return handleSaveRequest(data.payload);
    } else if (action === 'getHistory') {
      return handleGetHistoryRequest();
    } else {
      return createResponse({
        error: '未知的操作: ' + action
      }, 400);
    }
  } catch (error) {
    console.error('doPost 錯誤:', error);
    return createResponse({
      error: '服務器錯誤: ' + error.toString()
    }, 500);
  }
}

/**
 * 處理生成文本的請求
 */
function handleGenerateRequest(payload) {
  try {
    const prompt = payload.prompt;
    const temperature = payload.temperature || 0.7;
    const max_tokens = payload.max_tokens || 2000;
    const top_p = payload.top_p || 0.9;

    if (!prompt) {
      return createResponse({
        error: 'Prompt 不能為空'
      }, 400);
    }

    // 檢查 API Key 配置
    if (AI_SERVICE === 'openai' && !OPENAI_API_KEY) {
      return createResponse({
        error: '未配置 OpenAI API Key'
      }, 500);
    }

    if (AI_SERVICE === 'gemini' && !GEMINI_API_KEY) {
      return createResponse({
        error: '未配置 Gemini API Key'
      }, 500);
    }

    let result;
    if (AI_SERVICE === 'openai') {
      result = callOpenAI(prompt, temperature, max_tokens, top_p);
    } else if (AI_SERVICE === 'gemini') {
      result = callGemini(prompt, temperature, max_tokens);
    } else {
      return createResponse({
        error: '未知的 AI 服務: ' + AI_SERVICE
      }, 500);
    }

    if (result.error) {
      return createResponse(result, 400);
    }

    return createResponse({
      success: true,
      content: result.content
    });

  } catch (error) {
    console.error('生成請求錯誤:', error);
    return createResponse({
      error: '生成文本失敗: ' + error.toString()
    }, 500);
  }
}

/**
 * 處理保存請求
 */
function handleSaveRequest(payload) {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);

    if (!sheet) {
      return createResponse({
        error: 'Sheet "' + SHEET_NAME + '" 不存在'
      }, 400);
    }

    // 如果是第一行，添加表頭
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'ID',
        '時間戳',
        '類別',
        '主題',
        '風格',
        '讀者',
        '關鍵字',
        '標題',
        '內容',
        '創建時間'
      ]);
    }

    // 生成 ID
    const id = Utilities.getUuid();
    const timestamp = new Date().toISOString();

    // 添加新行
    sheet.appendRow([
      id,
      timestamp,
      payload.category || '',
      payload.topic || '',
      payload.tone || '',
      payload.audience || '',
      payload.keywords || '',
      payload.title || '',
      payload.content || '',
      new Date().toLocaleString('zh-TW')
    ]);

    return createResponse({
      success: true,
      message: '數據已保存到 Google Sheets',
      id: id
    });

  } catch (error) {
    console.error('保存請求錯誤:', error);
    return createResponse({
      error: '保存失敗: ' + error.toString()
    }, 500);
  }
}

/**
 * 處理獲取歷史的請求
 */
function handleGetHistoryRequest() {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);

    if (!sheet) {
      return createResponse({
        history: []
      });
    }

    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const history = [];

    // 跳過表頭，反向遍歷（最新的在前）
    for (let i = data.length - 1; i > 0; i--) {
      const row = data[i];
      history.push({
        id: row[0],
        timestamp: row[1],
        category: row[2],
        topic: row[3],
        tone: row[4],
        audience: row[5],
        keywords: row[6],
        title: row[7],
        content: row[8],
        createdTime: row[9],
        inputs: {
          category: row[2],
          topic: row[3],
          tone: row[4],
          audience: row[5],
          keywords: row[6]
        }
      });
    }

    return createResponse({
      success: true,
      history: history
    });

  } catch (error) {
    console.error('獲取歷史錯誤:', error);
    return createResponse({
      history: [],
      error: '獲取歷史失敗: ' + error.toString()
    });
  }
}

// ========================================
// OpenAI API 調用
// ========================================

function callOpenAI(prompt, temperature, max_tokens, top_p) {
  try {
    const url = 'https://api.openai.com/v1/chat/completions';

    const payload = {
      model: OPENAI_MODEL,
      messages: [
        {
          role: 'system',
          content: '你是一個專業的 AI 寫作助手，能夠根據用戶的要求生成高質量的文章內容。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: temperature,
      max_tokens: max_tokens,
      top_p: top_p
    };

    const options = {
      method: 'post',
      contentType: 'application/json',
      headers: {
        'Authorization': 'Bearer ' + OPENAI_API_KEY
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };

    const response = UrlFetchApp.fetch(url, options);
    const result = JSON.parse(response.getContentText());

    if (result.error) {
      return {
        error: result.error.message || '未知錯誤'
      };
    }

    const content = result.choices[0].message.content;

    return {
      success: true,
      content: content
    };

  } catch (error) {
    return {
      error: 'OpenAI API 調用失敗: ' + error.toString()
    };
  }
}

// ========================================
// Google Gemini API 調用
// ========================================

function callGemini(prompt, temperature, max_tokens) {
  try {
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
                GEMINI_MODEL + ':generateContent?key=' + GEMINI_API_KEY;

    const payload = {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ],
      generationConfig: {
        temperature: temperature,
        maxOutputTokens: max_tokens,
        topP: 0.9
      }
    };

    const options = {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };

    const response = UrlFetchApp.fetch(url, options);
    const result = JSON.parse(response.getContentText());

    if (result.error) {
      return {
        error: result.error.message || '未知錯誤'
      };
    }

    const content = result.candidates[0].content.parts[0].text;

    return {
      success: true,
      content: content
    };

  } catch (error) {
    return {
      error: 'Gemini API 調用失敗: ' + error.toString()
    };
  }
}

// ========================================
// 工具函數
// ========================================

/**
 * 創建統一的 JSON 回應
 */
function createResponse(data, status = 200) {
  const jsonString = JSON.stringify(data);
  return ContentService
    .createTextOutput(jsonString)
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * 測試 GAS 部署
 * 在部署後，訪問 Web App URL 來測試
 */
function doGet(e) {
  return HtmlService.createHtmlOutput(`
    <h1>✅ AI 寫作助手後端已部署</h1>
    <p>此為 Google Apps Script Web App。</p>
    <p>前端應通過 POST 請求調用此服務。</p>
    <hr>
    <h3>配置狀態:</h3>
    <ul>
      <li>AI 服務: ${AI_SERVICE}</li>
      <li>Sheet ID: ${SHEET_ID.substring(0, 20)}...</li>
      <li>Sheet 名稱: ${SHEET_NAME}</li>
      <li>OpenAI 配置: ${OPENAI_API_KEY ? '✅ 已配置' : '❌ 未配置'}</li>
      <li>Gemini 配置: ${GEMINI_API_KEY ? '✅ 已配置' : '❌ 未配置'}</li>
    </ul>
    <style>
      body { font-family: Arial, sans-serif; margin: 2rem; }
      h1 { color: #3b82f6; }
      ul { line-height: 2; }
    </style>
  `);
}
