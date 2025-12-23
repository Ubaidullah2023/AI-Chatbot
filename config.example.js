// Multi-AI Provider Configuration Template
// ⚠️ SECURITY WARNING: Never commit your actual API keys to version control!
// 
// INSTRUCTIONS:
// 1. Copy this file to config.js
// 2. Add your API keys to config.js (this file will be ignored by git)
// 3. Get your API keys from:
//    - Google Gemini: https://aistudio.google.com/api-keys
//    - OpenAI: https://platform.openai.com/api-keys
//    - Deepseek: https://platform.deepseek.com/api_keys
//    - Anthropic Claude: https://console.anthropic.com/settings/keys
//    - Groq: https://console.groq.com/keys
//    - Mistral AI: https://console.mistral.ai/api-keys/
//
// 4. IMPORTANT: Never hardcode API keys directly in HTML or JavaScript files!
//    Always use this config file or the settings modal in the chatbot.

const CONFIG = {
    // Google Gemini Configuration
    GEMINI: {
        API_KEY: '', // ⚠️ Get your key from: https://aistudio.google.com/api-keys
        MODEL: 'gemini-2.0-flash-exp' // Options: gemini-2.0-flash-exp, gemini-1.5-pro, gemini-1.5-flash
    },
    
    // OpenAI Configuration
    OPENAI: {
        API_KEY: '', // ⚠️ Get your key from: https://platform.openai.com/api-keys
        MODEL: 'gpt-4o' // Options: gpt-4o, gpt-4-turbo, gpt-3.5-turbo
    },
    
    // Deepseek Configuration
    DEEPSEEK: {
        API_KEY: '', // ⚠️ Get your key from: https://platform.deepseek.com/api_keys
        MODEL: 'deepseek-chat' // Options: deepseek-chat, deepseek-coder
    },
    
    // Anthropic Claude Configuration
    CLAUDE: {
        API_KEY: '', // ⚠️ Get your key from: https://console.anthropic.com/settings/keys
        MODEL: 'claude-3-5-sonnet-20241022' // Options: claude-3-5-sonnet-20241022, claude-3-opus-20240229
    },
    
    // Groq Configuration
    GROQ: {
        API_KEY: '', // ⚠️ Get your key from: https://console.groq.com/keys
        MODEL: 'llama-3.1-70b-versatile' // Options: llama-3.1-70b-versatile, mixtral-8x7b-32768
    },
    
    // Mistral AI Configuration
    MISTRAL: {
        API_KEY: '', // ⚠️ Get your key from: https://console.mistral.ai/api-keys/
        MODEL: 'mistral-large-latest' // Options: mistral-large-latest, mistral-medium
    }
};
