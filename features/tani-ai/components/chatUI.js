const TaniAiChat = (() => {
    const state = {
        messages: [],
        isTyping: false
    };

    let emptyState, chatContainer, input, sendBtn;

    function init() {
        emptyState = document.getElementById('taniAiEmptyState');
        chatContainer = document.getElementById('chatContainer');
        input = document.getElementById('chatInput');
        sendBtn = document.getElementById('chatSendBtn');

        if (!chatContainer || !input || !sendBtn) return;

        // Auto-resize textarea
        input.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
            if (this.value.trim() === '') {
                this.style.height = 'auto';
            }
        });

        // Handle Enter to send (Shift+Enter for newline)
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
            }
        });
        
        sendBtn.addEventListener('click', handleSend);

        // Bind quick actions
        const qaButtons = document.querySelectorAll('.qa-card');
        qaButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const prompt = btn.getAttribute('data-prompt');
                if (prompt) sendPrompt(prompt);
            });
        });
    }

    function sendPrompt(text) {
        input.value = text;
        handleSend();
    }

    function transitionToChat() {
        if (state.messages.length === 0) {
            emptyState.classList.add('hidden');
            setTimeout(() => {
                chatContainer.classList.add('visible');
            }, 300);
        }
    }

    function handleSend() {
        const text = input.value.trim();
        if (!text || state.isTyping) return;
        
        transitionToChat();
        
        addMessage('user', text);
        input.value = '';
        input.style.height = 'auto';
        input.focus();
        
        setTyping(true);
        
        TaniAiService.getAiResponse(text).then(response => {
            setTyping(false);
            addMessage('ai', response.text, response.suggestions);
        });
    }

    function setTyping(isTyping) {
        state.isTyping = isTyping;
        sendBtn.disabled = isTyping;
        
        if (isTyping) {
            const typingHtml = `
                <div class="chat-bubble ai" id="typingIndicator">
                    <div class="chat-bubble__avatar">
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke-width="2" fill="none" stroke="currentColor"><path d="M12 2a4 4 0 0 1 4 4v1h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a5 5 0 0 1-8 0H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1V6a4 4 0 0 1 4-4z"/><circle cx="9" cy="10" r="0.8" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="0.8" fill="currentColor" stroke="none"/><path d="M9 15s1 1 3 1 3-1 3-1"/></svg>
                    </div>
                    <div class="chat-bubble__content">
                        <div class="typing-indicator">
                            <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
                        </div>
                    </div>
                </div>
            `;
            chatContainer.insertAdjacentHTML('beforeend', typingHtml);
            scrollToBottom();
        } else {
            const indicator = document.getElementById('typingIndicator');
            if (indicator) indicator.remove();
        }
    }

    function addMessage(sender, text, suggestions = []) {
        state.messages.push({ sender, text, suggestions });
        
        const avatarSvg = sender === 'ai' 
            ? '<svg viewBox="0 0 24 24" width="20" height="20" stroke-width="2" fill="none" stroke="currentColor"><path d="M12 2a4 4 0 0 1 4 4v1h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a5 5 0 0 1-8 0H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1V6a4 4 0 0 1 4-4z"/><circle cx="9" cy="10" r="0.8" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="0.8" fill="currentColor" stroke="none"/><path d="M9 15s1 1 3 1 3-1 3-1"/></svg>'
            : '<svg viewBox="0 0 24 24" width="20" height="20" stroke-width="2" fill="none" stroke="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

        let cardsHtml = '';
        if (suggestions && suggestions.length > 0) {
            cardsHtml = `
                <div class="ai-recommendation-section">
                    <div class="ai-recommendation-title">Materi yang Direkomendasikan</div>
                    <div class="suggestion-cards">
            `;
            suggestions.forEach(item => {
                cardsHtml += `
                    <a href="javascript:void(0)" class="suggestion-card" onclick="alert('Fitur dummy: Membuka materi \\n\\n${item.title}\\n\\nOleh: ${item.uploadedBy}')">
                        <img src="${item.thumbnail}" class="suggestion-card__thumb" alt="${item.title}">
                        <div class="suggestion-card__info">
                            <div class="suggestion-card__title">${item.title}</div>
                            <div class="suggestion-card__meta">
                                <span class="suggestion-card__type">${item.type}</span> &bull; 
                                <span>${item.uploadedBy.split(' - ')[0]}</span>
                            </div>
                            <div class="suggestion-card__btn">Lihat Materi <svg viewBox="0 0 24 24" width="14" height="14" stroke-width="2" fill="none" stroke="currentColor"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
                        </div>
                    </a>
                `;
            });
            cardsHtml += '</div></div>';
        }

        // Convert newlines to br for formatting
        const formattedText = text.replace(/\n/g, '<br>');

        const msgHtml = `
            <div class="chat-bubble ${sender}">
                <div class="chat-bubble__avatar">${avatarSvg}</div>
                <div class="chat-bubble__content">
                    ${formattedText}
                    ${cardsHtml}
                </div>
            </div>
        `;

        chatContainer.insertAdjacentHTML('beforeend', msgHtml);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatContainer.scrollTo({
            top: chatContainer.scrollHeight,
            behavior: 'smooth'
        });
    }

    return { init, sendPrompt };
})();

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('taniAiEmptyState')) {
        TaniAiChat.init();
    }
});
