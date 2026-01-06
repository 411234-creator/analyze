/**
 * AI 靈感寫作助手 - 前端 JavaScript
 * 
 * 主要功能:
 * - 表單驗證和數據收集
 * - 與 Google Apps Script 後端通訊
 * - 顯示 AI 生成的內容
 * - 管理本地存儲和歷史記錄
 */

// ========================================
// 全局配置
// ========================================

const CONFIG = {
    // Google Apps Script Web App URL
    // 使用者需要根據自己的部署情況更新這個 URL
    GAS_URL: localStorage.getItem('gasUrl') || 'https://script.google.com/macros/d/YOUR_GAS_ID/userweb/exec',
    
    // Google Sheets ID (用於讀取歷史記錄)
    SHEET_ID: localStorage.getItem('sheetId') || '',
    
    // AI 模型配置
    AI_SETTINGS: {
        model: 'gpt-3.5-turbo',
        temperature: 0.7,
        max_tokens: 2000,
        top_p: 0.9
    },
    
    // 本地存儲鍵名
    STORAGE_KEYS: {
        DRAFT: 'aiwriter_draft',
        SETTINGS: 'aiwriter_settings',
        HISTORY: 'aiwriter_history'
    }
};

// ========================================
// 初始化應用
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ AI 靈感寫作助手已加載');
    
    // 載入設置
    loadSettings();
    
    // 綁定事件
    bindEvents();
    
    // 從本地存儲恢復表單數據
    restoreDraft();
    
    // 監聽字數計數
    monitorCharCount();
});

// ========================================
// 事件綁定
// ========================================

function bindEvents() {
    // 標籤頁切換
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const tabName = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            // switchTab 在下方定義
        });
    });
    
    // 進階選項展開
    const showAdvancedCheckbox = document.getElementById('showAdvanced');
    if (showAdvancedCheckbox) {
        showAdvancedCheckbox.addEventListener('change', function() {
            const advancedSection = document.getElementById('advanced-section');
            advancedSection.style.display = this.checked ? 'block' : 'none';
        });
    }
    
    // 滑桿值顯示
    const temperatureSlider = document.getElementById('temperature');
    if (temperatureSlider) {
        temperatureSlider.addEventListener('input', function() {
            document.getElementById('temp-value').textContent = this.value;
        });
    }
    
    const topPSlider = document.getElementById('topP');
    if (topPSlider) {
        topPSlider.addEventListener('input', function() {
            document.getElementById('topP-value').textContent = this.value;
        });
    }
    
    // 搜索功能
    const searchBox = document.getElementById('searchBox');
    if (searchBox) {
        searchBox.addEventListener('input', filterHistory);
    }
}

// ========================================
// 標籤頁管理
// ========================================

function switchTab(tabName) {
    // 隱藏所有標籤頁
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 移除所有按鈕的活躍狀態
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 顯示選中的標籤頁
    const targetTab = document.getElementById(tabName + '-tab');
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    // 設置按鈕的活躍狀態
    event.target.closest('.nav-btn').classList.add('active');
    
    // 標籤頁特定邏輯
    if (tabName === 'history') {
        loadHistory();
    }
}

// ========================================
// 表單驗證與數據收集
// ========================================

function collectInputs() {
    const topic = document.getElementById('topic').value.trim();
    const category = document.getElementById('category').value;
    const tone = document.getElementById('tone').value;
    const audience = document.getElementById('audience').value;
    const wordCount = parseInt(document.getElementById('wordCount').value) || 500;
    const keywords = document.getElementById('keywords').value.trim();
    const context = document.getElementById('context').value.trim();
    const temperature = parseFloat(document.getElementById('temperature').value);
    const topP = parseFloat(document.getElementById('topP').value);
    
    // 驗證必填欄位
    const errors = [];
    if (!topic) errors.push('請輸入文章主題');
    if (!category) errors.push('請選擇文章類別');
    if (!tone) errors.push('請選擇寫作風格');
    if (!audience) errors.push('請選擇目標讀者');
    
    if (errors.length > 0) {
        showError(errors.join('\n'));
        return null;
    }
    
    return {
        topic,
        category,
        tone,
        audience,
        wordCount,
        keywords,
        context,
        temperature,
        topP
    };
}

// ========================================
// 字數計數監聽
// ========================================

function monitorCharCount() {
    const fields = [
        { id: 'topic', countId: 'topic-count', maxLength: 200 },
        { id: 'keywords', countId: 'keywords-count', maxLength: 200 },
        { id: 'context', countId: 'context-count', maxLength: 1000 }
    ];
    
    fields.forEach(field => {
        const element = document.getElementById(field.id);
        if (element) {
            element.addEventListener('input', function() {
                document.getElementById(field.countId).textContent = this.value.length;
            });
        }
    });
}

// ========================================
// AI 內容生成
// ========================================

async function generateContent() {
    const inputs = collectInputs();
    if (!inputs) return;
    
    // 驗證 GAS URL 配置
    if (!CONFIG.GAS_URL || CONFIG.GAS_URL.includes('YOUR_GAS_ID')) {
        showError('❌ 請先在設置中配置 Google Apps Script URL');
        switchTab('settings');
        return;
    }
    
    // 禁用按鈕並顯示加載狀態
    const generateBtn = document.getElementById('generateBtn');
    const originalText = generateBtn.textContent;
    generateBtn.disabled = true;
    
    showLoading();
    
    try {
        // 建立 prompt
        const prompt = buildPrompt(inputs);
        
        // 調用 GAS 後端
        const response = await fetch(CONFIG.GAS_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                action: 'generate',
                payload: {
                    prompt,
                    temperature: inputs.temperature,
                    max_tokens: 2000,
                    top_p: inputs.topP
                }
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        const generatedText = data.content || data.text || data.message;
        
        if (!generatedText) {
            throw new Error('未能生成內容，請檢查 API 配置');
        }
        
        // 提取標題 (假設生成的第一行是標題)
        const lines = generatedText.split('\n').filter(line => line.trim());
        const title = lines[0].substring(0, 100) || inputs.topic;
        const content = generatedText;
        
        // 顯示結果
        displayResult(title, content, inputs);
        
        // 保存草稿
        saveDraft({
            inputs,
            title,
            content,
            timestamp: new Date()
        });
        
        showToast('✅ 內容生成成功！', 'success');
        
    } catch (error) {
        console.error('生成內容出錯:', error);
        showError(`❌ 生成失敗: ${error.message}`);
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = originalText;
        hideLoading();
    }
}

// ========================================
// Prompt 構建
// ========================================

function buildPrompt(inputs) {
    const styleDescriptions = {
        humorous: '幽默搞笑的風格',
        formal: '正式專業的風格',
        creative: '創意新奇的風格',
        emotional: '情感感人的風格',
        serious: '嚴肅深思的風格',
        casual: '輕鬆隨意的風格'
    };
    
    const audienceDescriptions = {
        general: '一般大眾',
        students: '學生',
        professionals: '專業人士',
        children: '兒童',
        elderly: '銀髮族',
        geeks: '科技愛好者'
    };
    
    const categoryDescriptions = {
        novel: '小說故事',
        news: '新聞報導',
        essay: '散文隨筆',
        technical: '技術文章',
        review: '影評書評',
        guide: '實用指南',
        other: '其他類型'
    };
    
    let prompt = `請根據以下要求生成一篇${categoryDescriptions[inputs.category]}：

【基本信息】
- 主題: ${inputs.topic}
- 風格: ${styleDescriptions[inputs.tone]}
- 目標讀者: ${audienceDescriptions[inputs.audience]}
- 目標字數: 約${inputs.wordCount}字

【內容要求】`;
    
    if (inputs.keywords) {
        prompt += `\n- 需要包含的關鍵字: ${inputs.keywords}`;
    }
    
    if (inputs.context) {
        prompt += `\n- 背景或額外說明: ${inputs.context}`;
    }
    
    prompt += `\n\n請生成高質量的${categoryDescriptions[inputs.category]}內容。`;
    
    return prompt;
}

// ========================================
// 結果顯示
// ========================================

function displayResult(title, content, inputs) {
    const resultContent = document.getElementById('resultContent');
    const resultTitle = document.getElementById('resultTitle');
    const resultText = document.getElementById('resultText');
    const resultTime = document.getElementById('resultTime');
    const resultWordCount = document.getElementById('resultWordCount');
    const emptyState = document.getElementById('emptyState');
    const resultActions = document.getElementById('resultActions');
    
    resultTitle.textContent = title;
    resultText.textContent = content;
    
    const now = new Date();
    resultTime.textContent = `⏰ ${now.toLocaleString('zh-TW')}`;
    resultWordCount.textContent = `📊 ${content.length} 字`;
    
    emptyState.style.display = 'none';
    resultContent.style.display = 'block';
    resultActions.style.display = 'flex';
    
    // 將當前結果保存到全局變數，供導出使用
    window.currentResult = {
        title,
        content,
        inputs
    };
}

// ========================================
// 複製和導出功能
// ========================================

function copyToClipboard() {
    const text = window.currentResult.content;
    navigator.clipboard.writeText(text).then(() => {
        showToast('✅ 已複製到剪貼板', 'success');
    }).catch(err => {
        showError('複製失敗: ' + err.message);
    });
}

function downloadAsText() {
    if (!window.currentResult) return;
    const { title, content } = window.currentResult;
    downloadFile(content, `${title}.txt`, 'text/plain');
}

function downloadAsMarkdown() {
    if (!window.currentResult) return;
    const { title, content } = window.currentResult;
    const markdown = `# ${title}\n\n${content}`;
    downloadFile(markdown, `${title}.md`, 'text/markdown');
}

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('✅ 文件已下載', 'success');
}

// ========================================
// 雲端存儲
// ========================================

async function saveToCloud() {
    if (!window.currentResult) {
        showError('沒有內容可保存');
        return;
    }
    
    if (!CONFIG.GAS_URL || CONFIG.GAS_URL.includes('YOUR_GAS_ID')) {
        showError('❌ 請先在設置中配置 Google Apps Script URL');
        switchTab('settings');
        return;
    }
    
    try {
        const { title, content, inputs } = window.currentResult;
        
        // 調用 GAS 後端保存
        const response = await fetch(CONFIG.GAS_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                action: 'save',
                payload: {
                    timestamp: new Date().toISOString(),
                    category: inputs.category,
                    topic: inputs.topic,
                    tone: inputs.tone,
                    audience: inputs.audience,
                    keywords: inputs.keywords,
                    title: title,
                    content: content
                }
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        showToast('✅ 已保存到雲端 Google Sheets', 'success');
        
        // 也保存到本地
        saveDraft({
            title,
            content,
            inputs,
            timestamp: new Date().toISOString()
        });
        
    } catch (error) {
        console.error('保存到雲端失敗:', error);
        showError(`保存失敗: ${error.message}`);
    }
}

// ========================================
// 本地存儲與草稿
// ========================================

function saveDraft(data) {
    try {
        localStorage.setItem(CONFIG.STORAGE_KEYS.DRAFT, JSON.stringify(data));
    } catch (error) {
        console.error('保存草稿失敗:', error);
    }
}

function restoreDraft() {
    try {
        const draft = localStorage.getItem(CONFIG.STORAGE_KEYS.DRAFT);
        if (draft) {
            const data = JSON.parse(draft);
            if (data.inputs) {
                // 恢復表單數據
                document.getElementById('topic').value = data.inputs.topic || '';
                document.getElementById('category').value = data.inputs.category || '';
                document.getElementById('tone').value = data.inputs.tone || '';
                document.getElementById('audience').value = data.inputs.audience || '';
                document.getElementById('keywords').value = data.inputs.keywords || '';
                document.getElementById('context').value = data.inputs.context || '';
            }
            if (data.title && data.content) {
                // 恢復結果
                displayResult(data.title, data.content, data.inputs);
            }
        }
    } catch (error) {
        console.error('恢復草稿失敗:', error);
    }
}

// ========================================
// 歷史記錄管理
// ========================================

async function loadHistory() {
    const historyList = document.getElementById('historyList');
    const historyEmpty = document.getElementById('historyEmpty');
    const historyLoading = document.getElementById('historyLoading');
    
    historyLoading.style.display = 'flex';
    historyList.style.display = 'none';
    historyEmpty.style.display = 'none';
    
    try {
        // 首先嘗試從本地存儲加載
        let historyData = getLocalHistory();
        
        // 如果配置了 GAS，嘗試從 Sheets 加載
        if (CONFIG.GAS_URL && !CONFIG.GAS_URL.includes('YOUR_GAS_ID')) {
            try {
                const response = await fetch(CONFIG.GAS_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        action: 'getHistory'
                    })
                });
                
                if (response.ok) {
                    const data = await response.json();
                    historyData = data.history || historyData;
                }
            } catch (error) {
                console.warn('無法從 Sheets 加載歷史:', error);
            }
        }
        
        displayHistory(historyData);
        
    } catch (error) {
        console.error('載入歷史記錄失敗:', error);
        showError('無法加載歷史記錄');
    } finally {
        historyLoading.style.display = 'none';
    }
}

function displayHistory(items) {
    const historyList = document.getElementById('historyList');
    const historyEmpty = document.getElementById('historyEmpty');
    
    if (!items || items.length === 0) {
        historyList.style.display = 'none';
        historyEmpty.style.display = 'block';
        return;
    }
    
    historyList.innerHTML = items.map((item, index) => `
        <li class="history-item" onclick="viewHistoryItem(${index})">
            <h4 class="history-item-title">${escapeHtml(item.title || '無標題')}</h4>
            <div class="history-item-meta">
                <span>${item.inputs?.category || '未分類'}</span>
                <span>${item.inputs?.tone || ''}</span>
                <span>${new Date(item.timestamp).toLocaleDateString('zh-TW')}</span>
            </div>
            <p class="history-item-preview">${escapeHtml(item.content.substring(0, 100))}...</p>
            <div class="history-item-actions">
                <button class="btn btn-secondary" onclick="event.stopPropagation(); copyHistoryItem(${index})">
                    📋 複製
                </button>
                <button class="btn btn-secondary" onclick="event.stopPropagation(); downloadHistoryItem(${index})">
                    📥 下載
                </button>
                <button class="btn btn-secondary" onclick="event.stopPropagation(); deleteHistoryItem(${index})">
                    🗑️ 刪除
                </button>
            </div>
        </li>
    `).join('');
    
    historyList.style.display = 'grid';
    historyEmpty.style.display = 'none';
}

function getLocalHistory() {
    try {
        const draft = localStorage.getItem(CONFIG.STORAGE_KEYS.DRAFT);
        return draft ? [JSON.parse(draft)] : [];
    } catch (error) {
        return [];
    }
}

function viewHistoryItem(index) {
    const items = getLocalHistory();
    if (items[index]) {
        const item = items[index];
        displayResult(item.title, item.content, item.inputs);
        switchTab('create');
    }
}

function copyHistoryItem(index) {
    const items = getLocalHistory();
    if (items[index]) {
        navigator.clipboard.writeText(items[index].content);
        showToast('✅ 已複製', 'success');
    }
}

function downloadHistoryItem(index) {
    const items = getLocalHistory();
    if (items[index]) {
        const { title, content } = items[index];
        downloadFile(content, `${title}.txt`, 'text/plain');
    }
}

function deleteHistoryItem(index) {
    if (confirm('確定要刪除此項目嗎？')) {
        const items = getLocalHistory();
        items.splice(index, 1);
        if (items.length > 0) {
            localStorage.setItem(CONFIG.STORAGE_KEYS.DRAFT, JSON.stringify(items[0]));
        } else {
            localStorage.removeItem(CONFIG.STORAGE_KEYS.DRAFT);
        }
        loadHistory();
        showToast('✅ 已刪除', 'success');
    }
}

function filterHistory() {
    const searchText = document.getElementById('searchBox').value.toLowerCase();
    const items = document.querySelectorAll('.history-item');
    
    items.forEach(item => {
        const title = item.querySelector('.history-item-title').textContent.toLowerCase();
        const preview = item.querySelector('.history-item-preview').textContent.toLowerCase();
        
        if (title.includes(searchText) || preview.includes(searchText)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

// ========================================
// 設置管理
// ========================================

function loadSettings() {
    try {
        const settings = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.SETTINGS) || '{}');
        
        document.getElementById('gasUrl').value = settings.gasUrl || CONFIG.GAS_URL;
        document.getElementById('sheetId').value = settings.sheetId || CONFIG.SHEET_ID;
        document.getElementById('darkMode').checked = settings.darkMode || false;
        document.getElementById('autoSave').checked = settings.autoSave !== false;
        document.getElementById('defaultWordCount').value = settings.defaultWordCount || 500;
        document.getElementById('defaultTone').value = settings.defaultTone || 'formal';
        
        applyDarkMode(settings.darkMode || false);
    } catch (error) {
        console.error('載入設置失敗:', error);
    }
}

function saveSettings() {
    try {
        const settings = {
            gasUrl: document.getElementById('gasUrl').value,
            sheetId: document.getElementById('sheetId').value,
            darkMode: document.getElementById('darkMode').checked,
            autoSave: document.getElementById('autoSave').checked,
            defaultWordCount: document.getElementById('defaultWordCount').value,
            defaultTone: document.getElementById('defaultTone').value
        };
        
        localStorage.setItem(CONFIG.STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
        
        // 更新全局配置
        CONFIG.GAS_URL = settings.gasUrl;
        CONFIG.SHEET_ID = settings.sheetId;
        
        applyDarkMode(settings.darkMode);
        
        showToast('✅ 設置已保存', 'success');
    } catch (error) {
        showError('保存設置失敗: ' + error.message);
    }
}

function applyDarkMode(enabled) {
    if (enabled) {
        document.documentElement.style.colorScheme = 'dark';
    } else {
        document.documentElement.style.colorScheme = 'light';
    }
}

// ========================================
// UI 輔助函數
// ========================================

function showLoading() {
    document.getElementById('loadingState').style.display = 'flex';
    document.getElementById('errorState').style.display = 'none';
    document.getElementById('resultContent').style.display = 'none';
    document.getElementById('emptyState').style.display = 'none';
}

function hideLoading() {
    document.getElementById('loadingState').style.display = 'none';
}

function showError(message) {
    const errorState = document.getElementById('errorState');
    const errorMessage = errorState.querySelector('.error-message');
    errorMessage.textContent = message;
    errorState.style.display = 'block';
    
    document.getElementById('loadingState').style.display = 'none';
    document.getElementById('resultContent').style.display = 'none';
    document.getElementById('emptyState').style.display = 'none';
}

function hideError() {
    document.getElementById('errorState').style.display = 'none';
    document.getElementById('emptyState').style.display = 'block';
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function clearForm() {
    document.getElementById('topic').value = '';
    document.getElementById('category').value = '';
    document.getElementById('tone').value = '';
    document.getElementById('audience').value = '';
    document.getElementById('keywords').value = '';
    document.getElementById('context').value = '';
    
    document.getElementById('resultContent').style.display = 'none';
    document.getElementById('resultActions').style.display = 'none';
    document.getElementById('emptyState').style.display = 'block';
    
    monitorCharCount();
    showToast('✅ 表單已清除', 'success');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// 為公開調用暴露函數
// ========================================

window.switchTab = switchTab;
window.generateContent = generateContent;
window.clearForm = clearForm;
window.copyToClipboard = copyToClipboard;
window.downloadAsText = downloadAsText;
window.downloadAsMarkdown = downloadAsMarkdown;
window.saveToCloud = saveToCloud;
window.loadHistory = loadHistory;
window.viewHistoryItem = viewHistoryItem;
window.copyHistoryItem = copyHistoryItem;
window.downloadHistoryItem = downloadHistoryItem;
window.deleteHistoryItem = deleteHistoryItem;
window.saveSettings = saveSettings;
window.hideError = hideError;
window.showToast = showToast;
