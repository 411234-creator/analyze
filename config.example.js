/*
 * 配置示例文件
 * 
 * 如果你想在前端保存配置（不推薦保存敏感信息），
 * 可以參考此文件的結構。
 * 
 * 建議: 敏感信息如 API Key 應存放在 GAS 中，
 * 而不是前端代碼中。
 */

// 本地存儲配置示例
const CONFIG_EXAMPLE = {
    // ========================================
    // 必需配置
    // ========================================
    
    // Google Apps Script Web App URL
    // 從第三步的 GAS 部署中獲得
    GAS_URL: 'https://script.google.com/macros/d/1ABC2DEF3GHI4JKL5MNO6/userweb/exec',
    
    // Google Sheets ID
    // 從 Google Sheets URL 中提取: /d/SHEET_ID/edit
    SHEET_ID: '1q2w3e4r5t6y7u8i9o0p1a2s3d4f5g6h',
    
    // ========================================
    // AI 模型配置
    // ========================================
    
    AI_SETTINGS: {
        // OpenAI 模型 (推薦 gpt-3.5-turbo 或 gpt-4)
        model: 'gpt-3.5-turbo',
        
        // 默認溫度 (0-2, 越高越創意)
        temperature: 0.7,
        
        // 默認最大 token 數
        max_tokens: 2000,
        
        // Top P (0-1, 用於控制多樣性)
        top_p: 0.9
    },
    
    // ========================================
    // UI 配置
    // ========================================
    
    UI: {
        // 默認字數
        defaultWordCount: 500,
        
        // 默認風格
        defaultTone: 'formal',
        
        // 是否啟用深色模式
        darkMode: false,
        
        // 是否自動保存
        autoSave: true
    },
    
    // ========================================
    // 本地存儲鍵名
    // ========================================
    
    STORAGE_KEYS: {
        // 保存當前草稿
        DRAFT: 'aiwriter_draft',
        
        // 保存用戶設置
        SETTINGS: 'aiwriter_settings',
        
        // 保存本地歷史 (如果不連接 Sheets)
        HISTORY: 'aiwriter_history'
    },
    
    // ========================================
    // 文章類別選項
    // ========================================
    
    CATEGORIES: [
        { value: 'novel', label: '小說故事' },
        { value: 'news', label: '新聞報導' },
        { value: 'essay', label: '散文隨筆' },
        { value: 'technical', label: '技術文章' },
        { value: 'review', label: '影評書評' },
        { value: 'guide', label: '實用指南' },
        { value: 'other', label: '其他類型' }
    ],
    
    // ========================================
    // 寫作風格選項
    // ========================================
    
    TONES: [
        { value: 'humorous', label: '幽默搞笑' },
        { value: 'formal', label: '正式專業' },
        { value: 'creative', label: '創意新奇' },
        { value: 'emotional', label: '情感感人' },
        { value: 'serious', label: '嚴肅深思' },
        { value: 'casual', label: '輕鬆隨意' }
    ],
    
    // ========================================
    // 目標讀者選項
    // ========================================
    
    AUDIENCES: [
        { value: 'general', label: '一般大眾' },
        { value: 'students', label: '學生' },
        { value: 'professionals', label: '專業人士' },
        { value: 'children', label: '兒童' },
        { value: 'elderly', label: '銀髮族' },
        { value: 'geeks', label: '科技愛好者' }
    ]
};

// ========================================
// 使用此配置的方法
// ========================================

/*
在 script.js 中，你可以這樣使用：

// 加載配置
const CONFIG = {
    ...CONFIG_EXAMPLE,
    GAS_URL: localStorage.getItem('gasUrl') || CONFIG_EXAMPLE.GAS_URL
};

// 或者動態構建選項：
function buildCategoryOptions() {
    return CONFIG.CATEGORIES.map(cat => 
        `<option value="${cat.value}">${cat.label}</option>`
    ).join('');
}

// 保存用戶配置
function saveUserConfig(config) {
    localStorage.setItem('aiwriter_config', JSON.stringify(config));
}

// 加載用戶配置
function loadUserConfig() {
    const saved = localStorage.getItem('aiwriter_config');
    return saved ? JSON.parse(saved) : CONFIG_EXAMPLE;
}
*/

// ========================================
// 環境變數示例 (用於 Google Apps Script)
// ========================================

/*
// 在 Google Apps Script 中，使用 ScriptProperties 存儲敏感信息：

// 設置 ScriptProperties
const scriptProperties = PropertiesService.getScriptProperties();
scriptProperties.setProperty('OPENAI_API_KEY', 'sk-...');
scriptProperties.setProperty('SHEET_ID', '...');

// 讀取 ScriptProperties
const API_KEY = scriptProperties.getProperty('OPENAI_API_KEY');

// 這樣 API Key 不會暴露於代碼中
*/
