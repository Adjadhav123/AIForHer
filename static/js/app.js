class WomenStartupAssistant {
    constructor() {
        this.isRecording = false;
        this.isTyping = false;
        this.recognition = null;
        this.synthesis = null;
        this.currentLanguage = 'en';
        this.userProfile = {};
        this.settings = {
            tts: true,
            voiceInput: true,
            darkMode: false,
            autoScroll: true
        };
        this.chatHistory = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeSpeech();
        this.loadSettings();
        this.loadProfile();
        this.setupAutoResize();
        this.setupQuickActions();
        this.setupCategoryHandlers();
        this.showWelcomeMessage();
    }

    setupEventListeners() {
        // Input handling
        const messageInput = document.getElementById('messageInput');
        const sendBtn = document.getElementById('sendBtn');
        const voiceBtn = document.getElementById('voiceBtn');
        
        // Header controls
        const profileBtn = document.getElementById('profileBtn');
        const settingsBtn = document.getElementById('settingsBtn');
        const clearChatBtn = document.getElementById('clearChatBtn');
        const languageSelect = document.getElementById('languageSelect');
        const ttsToggleBtn = document.getElementById('ttsToggleBtn');
        
        // Modal controls
        const closeProfileBtn = document.getElementById('closeProfileBtn');
        const closeSettingsBtn = document.getElementById('closeSettingsBtn');
        const saveProfileBtn = document.getElementById('saveProfileBtn');
        const cancelProfileBtn = document.getElementById('cancelProfileBtn');
        const saveSettingsBtn = document.getElementById('saveSettingsBtn');
        const cancelSettingsBtn = document.getElementById('cancelSettingsBtn');

        // Event listeners
        messageInput.addEventListener('input', () => {
            this.handleInputChange();
            this.adjustTextareaHeight();
        });
        
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        sendBtn.addEventListener('click', () => this.sendMessage());
        voiceBtn.addEventListener('click', () => this.toggleVoiceRecording());
        profileBtn.addEventListener('click', () => this.openProfile());
        settingsBtn.addEventListener('click', () => this.openSettings());
        clearChatBtn.addEventListener('click', () => this.clearChat());
        languageSelect.addEventListener('change', (e) => this.changeLanguage(e.target.value));
        ttsToggleBtn.addEventListener('click', () => this.toggleTTS());
        
        // Profile modal
        closeProfileBtn.addEventListener('click', () => this.closeProfile());
        cancelProfileBtn.addEventListener('click', () => this.closeProfile());
        saveProfileBtn.addEventListener('click', () => this.saveProfile());
        
        // Settings modal
        closeSettingsBtn.addEventListener('click', () => this.closeSettings());
        cancelSettingsBtn.addEventListener('click', () => this.closeSettings());
        saveSettingsBtn.addEventListener('click', () => this.saveSettings());

        // Settings toggles
        document.getElementById('ttsEnabled').addEventListener('change', (e) => {
            this.settings.tts = e.target.checked;
            this.updateTTSButton();
        });
        
        document.getElementById('voiceInputEnabled').addEventListener('change', (e) => {
            this.settings.voiceInput = e.target.checked;
        });
        
        document.getElementById('darkModeEnabled').addEventListener('change', (e) => {
            this.settings.darkMode = e.target.checked;
            this.toggleDarkMode(e.target.checked);
        });
        
        document.getElementById('autoScrollEnabled').addEventListener('change', (e) => {
            this.settings.autoScroll = e.target.checked;
        });

        // Close modals on outside click
        document.getElementById('profileModal').addEventListener('click', (e) => {
            if (e.target.id === 'profileModal') {
                this.closeProfile();
            }
        });

        document.getElementById('settingsModal').addEventListener('click', (e) => {
            if (e.target.id === 'settingsModal') {
                this.closeSettings();
            }
        });
    }

    initializeSpeech() {
        // Initialize Speech Recognition
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            this.recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = this.getLanguageCode();

            this.recognition.onstart = () => {
                this.isRecording = true;
                document.getElementById('voiceBtn').classList.add('recording');
                this.showToast('🎤 Listening...', 'success');
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('messageInput').value = transcript;
                this.handleInputChange();
                this.adjustTextareaHeight();
            };

            this.recognition.onend = () => {
                this.isRecording = false;
                document.getElementById('voiceBtn').classList.remove('recording');
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.showToast('❌ Speech recognition error', 'error');
                this.isRecording = false;
                document.getElementById('voiceBtn').classList.remove('recording');
            };
        }

        // Initialize Speech Synthesis
        this.synthesis = window.speechSynthesis;
    }

    getLanguageCode() {
        const languageCodes = {
            'en': 'en-US',
            'hi': 'hi-IN',
            'mr': 'mr-IN',
            'ta': 'ta-IN',
            'te': 'te-IN',
            'bn': 'bn-IN',
            'gu': 'gu-IN',
            'pa': 'pa-IN'
        };
        return languageCodes[this.currentLanguage] || 'en-US';
    }

    setupAutoResize() {
        const textarea = document.getElementById('messageInput');
        textarea.style.height = 'auto';
        textarea.style.overflow = 'hidden';
    }

    adjustTextareaHeight() {
        const textarea = document.getElementById('messageInput');
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }

    setupQuickActions() {
        document.querySelectorAll('.quick-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                this.handleQuickAction(action);
            });
        });
    }

    setupCategoryHandlers() {
        document.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const category = e.currentTarget.dataset.category;
                this.handleCategorySelect(category);
            });
        });
    }

    showWelcomeMessage() {
        // Welcome message is already in HTML, just ensure it's visible
        const messagesContainer = document.getElementById('chatMessages');
        if (messagesContainer.children.length === 0) {
            // If no welcome message, scroll might be needed
            this.scrollToBottom();
        }
    }

    handleInputChange() {
        const messageInput = document.getElementById('messageInput');
        const sendBtn = document.getElementById('sendBtn');
        const hasText = messageInput.value.trim().length > 0;
        
        sendBtn.disabled = !hasText;
        
        if (hasText) {
            sendBtn.style.opacity = '1';
            sendBtn.style.transform = 'scale(1)';
        } else {
            sendBtn.style.opacity = '0.5';
            sendBtn.style.transform = 'scale(0.9)';
        }
    }

    async sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();
        
        if (!message) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        
        // Clear input
        messageInput.value = '';
        this.handleInputChange();
        this.adjustTextareaHeight();

        // Show typing indicator
        this.showTypingIndicator();

        try {
            // Prepare request data
            const requestData = {
                message: message,
                language: this.currentLanguage,
                profile: Object.keys(this.userProfile).length > 0 ? this.userProfile : null
            };

            // Send to backend
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Remove typing indicator
            this.removeTypingIndicator();
            
            // Add bot response
            if (data.success) {
                this.addMessage(data.response, 'bot');
                if (this.settings.tts) {
                    this.speakMessage(data.response);
                }
            } else {
                let errorMessage = 'I apologize, but I encountered an error. Please try again.';
                if (data.fallback_response) {
                    errorMessage = data.fallback_response;
                }
                this.addMessage(errorMessage, 'bot');
                this.showToast('❌ ' + (data.error || 'Unknown error occurred'), 'error');
            }

        } catch (error) {
            console.error('Error sending message:', error);
            this.removeTypingIndicator();
            this.addMessage('I apologize, but I\'m having trouble connecting right now. Please check your internet connection and try again.', 'bot');
            this.showToast('❌ Connection error', 'error');
        }
    }

    addMessage(content, type) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = type === 'bot' ? '<i class="fas fa-rocket"></i>' : '<i class="fas fa-user"></i>';

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.innerHTML = this.formatMessage(content);

        // Add message actions for bot messages
        if (type === 'bot') {
            const messageActions = document.createElement('div');
            messageActions.className = 'message-actions';
            messageActions.innerHTML = `
                <button class="action-btn" onclick="startupAssistant.speakMessage(\`${content.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)">
                    <i class="fas fa-volume-up"></i> Speak
                </button>
                <button class="action-btn" onclick="startupAssistant.copyMessage(\`${content.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)">
                    <i class="fas fa-copy"></i> Copy
                </button>
            `;
            messageText.appendChild(messageActions);
        }

        messageContent.appendChild(messageText);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);

        messagesContainer.appendChild(messageDiv);

        // Auto-scroll to bottom
        if (this.settings.autoScroll) {
            this.scrollToBottom();
        }

        // Store in history
        this.chatHistory.push({ content, type, timestamp: new Date() });
    }

    formatMessage(content) {
        // Convert markdown-like formatting to HTML
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>')
            .replace(/(\d+\.)\s/g, '<br><strong>$1</strong> ')
            .replace(/^#{1,3}\s(.+)$/gm, '<h3 style="color: #667eea; margin: 15px 0 10px 0;">$1</h3>')
            .replace(/^-\s(.+)$/gm, '<br>• $1')
            .replace(/\*\*([^*]+)\*\*:/g, '<strong style="color: #667eea;">$1:</strong>');
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-rocket"></i>
            </div>
            <div class="message-content">
                <div class="typing-dots">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        
        if (this.settings.autoScroll) {
            this.scrollToBottom();
        }
    }

    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatMessages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    toggleVoiceRecording() {
        if (!this.settings.voiceInput) {
            this.showToast('❌ Voice input is disabled in settings', 'error');
            return;
        }

        if (!this.recognition) {
            this.showToast('❌ Speech recognition not supported', 'error');
            return;
        }

        if (this.isRecording) {
            this.recognition.stop();
        } else {
            this.recognition.lang = this.getLanguageCode();
            this.recognition.start();
        }
    }

    handleQuickAction(action) {
        const messages = {
            personalized: "I want to get personalized startup ideas based on my background, skills, and interests. Can you help me?",
            lowbudget: "What are some startup ideas that require very low initial investment but have good growth potential?",
            online: "I'm interested in online business ideas that I can start from home. What are my options?",
            worklife: "I need startup ideas that offer good work-life balance. What businesses can I run while maintaining flexibility?"
        };

        const message = messages[action];
        if (message) {
            document.getElementById('messageInput').value = message;
            this.handleInputChange();
            this.adjustTextareaHeight();
            // Auto-send the message
            setTimeout(() => this.sendMessage(), 100);
        }
    }

    handleCategorySelect(category) {
        const messages = {
            tech: "I'm interested in technology and digital startup ideas. What are some innovative tech businesses I can start?",
            health: "I want to explore health and wellness startup opportunities. What are some promising ideas in this sector?",
            education: "I'm passionate about education and would like to start an education-related business. What are my options?",
            creative: "I have creative skills and want to start a business in the creative arts sector. What startup ideas would work?",
            retail: "I'm interested in retail and e-commerce opportunities. What are some good startup ideas in this space?",
            consulting: "I want to start a consulting business based on my expertise. How can I turn my knowledge into a startup?"
        };

        const message = messages[category];
        if (message) {
            document.getElementById('messageInput').value = message;
            this.handleInputChange();
            this.adjustTextareaHeight();
            // Auto-send the message
            setTimeout(() => this.sendMessage(), 100);
        }
    }

    speakMessage(text) {
        if (!this.settings.tts || !this.synthesis) return;

        // Stop any ongoing speech
        this.synthesis.cancel();

        // Clean text for speech
        const cleanText = text.replace(/<[^>]*>/g, '').replace(/\*\*/g, '').replace(/\*/g, '');
        
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = this.getLanguageCode();
        utterance.rate = 0.9;
        utterance.pitch = 1;

        // Add event listeners for speech events
        utterance.onstart = () => {
            const ttsToggleBtn = document.getElementById('ttsToggleBtn');
            if (ttsToggleBtn) {
                ttsToggleBtn.style.animation = 'pulse 1.5s infinite';
            }
        };

        utterance.onend = () => {
            const ttsToggleBtn = document.getElementById('ttsToggleBtn');
            if (ttsToggleBtn) {
                ttsToggleBtn.style.animation = '';
            }
        };

        this.synthesis.speak(utterance);
    }

    toggleTTS() {
        this.settings.tts = !this.settings.tts;
        
        if (!this.settings.tts && this.synthesis) {
            this.synthesis.cancel();
        }
        
        this.updateTTSButton();
        this.saveSettings();
        
        const status = this.settings.tts ? 'ON' : 'OFF';
        this.showToast(`🔊 Text-to-Speech ${status}`, this.settings.tts ? 'success' : 'info');
    }

    updateTTSButton() {
        const ttsToggleBtn = document.getElementById('ttsToggleBtn');
        if (!ttsToggleBtn) return;
        
        const icon = ttsToggleBtn.querySelector('i');
        
        if (this.settings.tts) {
            ttsToggleBtn.classList.remove('tts-inactive');
            ttsToggleBtn.classList.add('tts-active');
            ttsToggleBtn.title = 'Text-to-Speech ON (Click to turn OFF)';
            icon.className = 'fas fa-volume-up';
        } else {
            ttsToggleBtn.classList.remove('tts-active');
            ttsToggleBtn.classList.add('tts-inactive');
            ttsToggleBtn.title = 'Text-to-Speech OFF (Click to turn ON)';
            icon.className = 'fas fa-volume-mute';
        }
    }

    copyMessage(text) {
        const cleanText = text.replace(/<[^>]*>/g, '');
        navigator.clipboard.writeText(cleanText).then(() => {
            this.showToast('✅ Message copied to clipboard', 'success');
        }).catch(() => {
            this.showToast('❌ Failed to copy message', 'error');
        });
    }

    changeLanguage(language) {
        this.currentLanguage = language;
        if (this.recognition) {
            this.recognition.lang = this.getLanguageCode();
        }
        this.showToast(`🌐 Language changed to ${language.toUpperCase()}`, 'success');
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the chat history?')) {
            const messagesContainer = document.getElementById('chatMessages');
            // Keep only the welcome message
            const welcomeMessage = messagesContainer.querySelector('.welcome-message');
            messagesContainer.innerHTML = '';
            if (welcomeMessage) {
                messagesContainer.appendChild(welcomeMessage.cloneNode(true));
            }
            this.chatHistory = [];
            this.showToast('✅ Chat cleared', 'success');
        }
    }

    // Profile Management
    openProfile() {
        document.getElementById('profileModal').style.display = 'flex';
        this.loadProfileForm();
    }

    closeProfile() {
        document.getElementById('profileModal').style.display = 'none';
    }

    loadProfileForm() {
        // Load current profile data into form
        document.getElementById('education').value = this.userProfile.education || '';
        document.getElementById('experience').value = this.userProfile.experience || '';
        document.getElementById('interests').value = this.userProfile.interests || '';
        document.getElementById('skills').value = this.userProfile.skills || '';
        document.getElementById('location').value = this.userProfile.location || '';
        document.getElementById('budget').value = this.userProfile.budget || '';
        document.getElementById('timeCommitment').value = this.userProfile.time_commitment || '';
    }

    saveProfile() {
        // Collect form data
        this.userProfile = {
            education: document.getElementById('education').value,
            experience: document.getElementById('experience').value,
            interests: document.getElementById('interests').value,
            skills: document.getElementById('skills').value,
            location: document.getElementById('location').value,
            budget: document.getElementById('budget').value,
            time_commitment: document.getElementById('timeCommitment').value
        };

        // Save to localStorage
        localStorage.setItem('startupAssistantProfile', JSON.stringify(this.userProfile));
        
        this.closeProfile();
        this.showToast('✅ Profile saved successfully', 'success');
    }

    loadProfile() {
        const saved = localStorage.getItem('startupAssistantProfile');
        if (saved) {
            try {
                this.userProfile = JSON.parse(saved);
            } catch (e) {
                console.error('Error loading profile:', e);
                this.userProfile = {};
            }
        }
    }

    // Settings Management
    openSettings() {
        document.getElementById('settingsModal').style.display = 'flex';
        this.loadSettingsForm();
    }

    closeSettings() {
        document.getElementById('settingsModal').style.display = 'none';
    }

    loadSettingsForm() {
        document.getElementById('ttsEnabled').checked = this.settings.tts;
        document.getElementById('voiceInputEnabled').checked = this.settings.voiceInput;
        document.getElementById('darkModeEnabled').checked = this.settings.darkMode;
        document.getElementById('autoScrollEnabled').checked = this.settings.autoScroll;
    }

    saveSettings() {
        // Collect settings from form
        this.settings = {
            tts: document.getElementById('ttsEnabled').checked,
            voiceInput: document.getElementById('voiceInputEnabled').checked,
            darkMode: document.getElementById('darkModeEnabled').checked,
            autoScroll: document.getElementById('autoScrollEnabled').checked
        };

        // Apply settings
        this.toggleDarkMode(this.settings.darkMode);
        this.updateTTSButton();

        // Save to localStorage
        localStorage.setItem('startupAssistantSettings', JSON.stringify(this.settings));
        
        this.closeSettings();
        this.showToast('✅ Settings saved', 'success');
    }

    loadSettings() {
        const saved = localStorage.getItem('startupAssistantSettings');
        if (saved) {
            try {
                this.settings = { ...this.settings, ...JSON.parse(saved) };
            } catch (e) {
                console.error('Error loading settings:', e);
            }
        }
        
        this.toggleDarkMode(this.settings.darkMode);
        this.updateTTSButton();
    }

    toggleDarkMode(enabled) {
        if (enabled) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }

    showToast(message, type = 'success') {
        const toastId = type === 'error' ? 'errorToast' : 'successToast';
        const messageId = type === 'error' ? 'errorMessage' : 'successMessage';
        
        const toast = document.getElementById(toastId);
        const messageEl = document.getElementById(messageId);
        
        if (toast && messageEl) {
            messageEl.textContent = message;
            toast.style.display = 'flex';
            
            // Auto-hide after 4 seconds
            setTimeout(() => {
                toast.style.display = 'none';
            }, 4000);
        }
    }

    showLoading() {
        document.getElementById('loadingOverlay').style.display = 'flex';
    }

    hideLoading() {
        document.getElementById('loadingOverlay').style.display = 'none';
    }
}

// Initialize the startup assistant when page loads
let startupAssistant;
document.addEventListener('DOMContentLoaded', () => {
    startupAssistant = new WomenStartupAssistant();
});

// Global functions for inline event handlers
window.startupAssistant = {
    speakMessage: (text) => startupAssistant.speakMessage(text),
    copyMessage: (text) => startupAssistant.copyMessage(text)
};