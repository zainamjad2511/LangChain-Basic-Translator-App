// DOM elements
const sourceLanguage = document.getElementById('sourceLanguage');
const targetLanguage = document.getElementById('targetLanguage');
const swapLanguagesBtn = document.getElementById('swapLanguages');
const sourceText = document.getElementById('sourceText');
const translatedText = document.getElementById('translatedText');
const translateBtn = document.getElementById('translateBtn');
const clearInputBtn = document.getElementById('clearInput');
const copyTranslationBtn = document.getElementById('copyTranslation');
const speakTranslationBtn = document.getElementById('speakTranslation');
const charCount = document.getElementById('charCount');
const loadingIndicator = document.getElementById('loadingIndicator');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// State
let isTranslating = false;

// Event listeners
document.addEventListener('DOMContentLoaded', initializeApp);
sourceText.addEventListener('input', updateCharCount);
translateBtn.addEventListener('click', handleTranslate);
clearInputBtn.addEventListener('click', clearInput);
copyTranslationBtn.addEventListener('click', copyTranslation);
speakTranslationBtn.addEventListener('click', speakTranslation);
swapLanguagesBtn.addEventListener('click', swapLanguages);

// Initialize the app
function initializeApp() {
    updateCharCount();
    hideError();
    
    // Check available speech synthesis voices
    checkAvailableVoices();
}

// Check available speech synthesis voices
function checkAvailableVoices() {
    if (window.speechSynthesis) {
        // Wait for voices to load
        speechSynthesis.onvoiceschanged = () => {
            const voices = speechSynthesis.getVoices();
            console.log('Available voices:', voices.length);
            
            // Log available languages for debugging
            const availableLanguages = [...new Set(voices.map(voice => voice.lang))];
            console.log('Available language codes:', availableLanguages);
        };
    }
}

// Update character count
function updateCharCount() {
    const count = sourceText.value.length;
    charCount.textContent = `${count} characters`;
    
    // Enable/disable translate button based on input
    translateBtn.disabled = count === 0 || isTranslating;
}

// Handle translation
async function handleTranslate() {
    const text = sourceText.value.trim();
    const fromLang = sourceLanguage.value;
    const toLang = targetLanguage.value;
    
    if (!text) {
        showError('Please enter some text to translate.');
        return;
    }
    
    if (fromLang === toLang) {
        showError('Source and target languages must be different.');
        return;
    }
    
    setTranslating(true);
    hideError();
    
    try {
        const response = await fetch('/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                fromLanguage: fromLang,
                toLanguage: toLang
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        translatedText.value = data.translation;
        
    } catch (error) {
        console.error('Translation error:', error);
        showError(`Translation failed: ${error.message}`);
    } finally {
        setTranslating(false);
    }
}

// Set translating state
function setTranslating(translating) {
    isTranslating = translating;
    translateBtn.disabled = translating;
    
    if (translating) {
        loadingIndicator.classList.remove('hidden');
        translateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Translating...';
    } else {
        loadingIndicator.classList.add('hidden');
        translateBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Translate';
    }
}

// Clear input
function clearInput() {
    sourceText.value = '';
    translatedText.value = '';
    updateCharCount();
    hideError();
}

// Copy translation
async function copyTranslation() {
    const text = translatedText.value;
    if (!text) {
        showError('No translation to copy.');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        showSuccessMessage('Translation copied to clipboard!');
    } catch (error) {
        console.error('Copy failed:', error);
        showError('Failed to copy translation.');
    }
}

// Speak translation
function speakTranslation() {
    const text = translatedText.value;
    if (!text) {
        showError('No translation to speak.');
        return;
    }
    
    const language = targetLanguage.value;
    const languageCode = getLanguageCode(language);
    
    // Check if speech synthesis is supported
    if (!window.speechSynthesis) {
        showError('Speech synthesis is not supported in this browser.');
        return;
    }
    
    try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = languageCode;
        
        // Add error handling for unsupported languages
        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            if (event.error === 'not-allowed' || event.error === 'language-not-supported') {
                showError(`Speech synthesis is not available for ${language}. Try using a different language.`);
            } else {
                showError('Failed to speak translation. Please try again.');
            }
        };
        
        // Add success feedback
        utterance.onend = () => {
            console.log(`Successfully spoke ${language} text`);
        };
        
        speechSynthesis.speak(utterance);
        
        // Show feedback for languages that might not work well
        if (['ur-PK', 'hi-IN', 'ar-SA'].includes(languageCode)) {
            showSuccessMessage(`Attempting to speak in ${language}... (Limited browser support)`);
        }
        
    } catch (error) {
        console.error('Speech failed:', error);
        showError('Failed to speak translation.');
    }
}

// Swap languages
function swapLanguages() {
    const tempLang = sourceLanguage.value;
    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = tempLang;
    
    // Swap text if there's content
    if (sourceText.value || translatedText.value) {
        const tempText = sourceText.value;
        sourceText.value = translatedText.value;
        translatedText.value = tempText;
        updateCharCount();
    }
}

// Show error message
function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
    
    // Auto-hide after 5 seconds
    setTimeout(hideError, 5000);
}

// Hide error message
function hideError() {
    errorMessage.classList.add('hidden');
}

// Show success message (temporary)
function showSuccessMessage(message) {
    // Create a temporary success message
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #48bb78;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        font-weight: 500;
    `;
    successDiv.textContent = message;
    
    document.body.appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.parentNode.removeChild(successDiv);
        }
    }, 3000);
}

// Get language code for speech synthesis
function getLanguageCode(language) {
    const languageCodes = {
        'English': 'en-US',
        'Spanish': 'es-ES',
        'French': 'fr-FR',
        'German': 'de-DE',
        'Italian': 'it-IT',
        'Portuguese': 'pt-PT',
        'Russian': 'ru-RU',
        'Japanese': 'ja-JP',
        'Korean': 'ko-KR',
        'Chinese': 'zh-CN',
        'Arabic': 'ar-SA',
        'Hindi': 'hi-IN',
        'Urdu': 'ur-PK'
    };
    
    return languageCodes[language] || 'en-US';
}

// Get fallback language code for better speech support
function getFallbackLanguageCode(language) {
    const fallbackCodes = {
        'Urdu': 'en-US', // Fallback to English for Urdu
        'Hindi': 'en-US', // Fallback to English for Hindi
        'Arabic': 'en-US' // Fallback to English for Arabic
    };
    
    return fallbackCodes[language] || getLanguageCode(language);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to translate
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!isTranslating && sourceText.value.trim()) {
            handleTranslate();
        }
    }
    
    // Ctrl/Cmd + Shift + C to copy translation
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        copyTranslation();
    }
    
    // Escape to clear
    if (e.key === 'Escape') {
        clearInput();
    }
});

// Auto-resize textareas
function autoResize(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
}

sourceText.addEventListener('input', () => autoResize(sourceText));
translatedText.addEventListener('input', () => autoResize(translatedText));

// Add some helpful placeholder text on focus
sourceText.addEventListener('focus', () => {
    if (!sourceText.value) {
        sourceText.placeholder = 'Type or paste your text here...';
    }
});

// Add loading animation to buttons
function addButtonLoading(button, text) {
    const originalHTML = button.innerHTML;
    button.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
    button.disabled = true;
    
    return () => {
        button.innerHTML = originalHTML;
        button.disabled = false;
    };
}

// Handle network errors gracefully
window.addEventListener('online', () => {
    hideError();
});

window.addEventListener('offline', () => {
    showError('You are offline. Please check your internet connection.');
}); 