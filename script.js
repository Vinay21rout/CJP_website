document.addEventListener('DOMContentLoaded', () => {
    // Mini-Game Logic: Squash the Opposition!
    const cjpFighter = document.getElementById('cjp-fighter');
    const oppositionFighter = document.getElementById('opposition-fighter');
    const oppHealthBar = document.getElementById('opp-health-bar');
    const gameStatus = document.getElementById('game-status');
    
    let oppHealth = 100;
    const damagePerClick = 15;

    if (cjpFighter && oppHealthBar) {
        cjpFighter.addEventListener('click', () => {
            if (oppHealth <= 0) return; // Game over

            // Animate CJP fighter
            cjpFighter.style.transform = 'scale(1.3) translateX(10px)';
            setTimeout(() => {
                cjpFighter.style.transform = 'scale(1) translateX(0)';
            }, 100);

            // Animate Opposition taking hit
            oppositionFighter.style.transform = 'translateX(5px) rotate(5deg)';
            setTimeout(() => {
                oppositionFighter.style.transform = 'translateX(0) rotate(0)';
            }, 100);

            // Reduce health
            oppHealth -= damagePerClick;
            if (oppHealth < 0) oppHealth = 0;
            
            // Update health bar UI
            oppHealthBar.style.width = `${oppHealth}%`;

            // Change color based on health
            if (oppHealth < 40) {
                oppHealthBar.style.background = '#e17055';
            }

            if (oppHealth <= 0) {
                gameStatus.textContent = "COCKROACH WINS! Opposition Squashed.";
                oppositionFighter.textContent = "☠️";
                oppHealthBar.style.width = "0%";
            } else {
                const hitsLeft = Math.ceil(oppHealth / damagePerClick);
                gameStatus.textContent = `Hit them ${hitsLeft} more time${hitsLeft > 1 ? 's' : ''}!`;
            }
        });
    }

    // Chatbot Logic
    const chatTrigger = document.getElementById('chat-trigger');
    const chatContainer = document.getElementById('chatbot-container');
    const chatToggleBtn = document.getElementById('chatbot-toggle-btn');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatBody = document.getElementById('chatbot-body');

    // Toggle Chatbot
    const toggleChat = () => {
        chatContainer.classList.toggle('active');
        if(chatContainer.classList.contains('active')) {
            chatTrigger.style.display = 'none';
            chatInput.focus();
        } else {
            chatTrigger.style.display = 'block';
        }
    };

    chatTrigger.addEventListener('click', toggleChat);
    chatToggleBtn.addEventListener('click', toggleChat);

    // Pre-defined Agenda Responses
    const agendaResponses = [
        {
            keywords: ['unemployment', 'job', 'work'],
            response: "Unemployment is a pest! Our main agenda is to build 'Roach Motels' of Industry—places where jobs are created and unemployment goes to disappear forever. We promise 100% employment for all!"
        },
        {
            keywords: ['agenda', 'manifesto', 'plan'],
            response: "The Cockroach Janta Party Manifesto: 1. Eradicate unemployment. 2. Build unbreakable infrastructure (because we survive anything). 3. Ensure free crumbs (basic income) for everyone!"
        },
        {
            keywords: ['who', 'cockroach', 'party'],
            response: "We are the Cockroach Janta Party (CJP). We are resilient, we multiply fast, and we are everywhere. Just like the working class! We represent survival and tenacity."
        },
        {
            keywords: ['hello', 'hi', 'hey'],
            response: "Greetings! Are you ready to squash unemployment with the CJP? Ask me about our agenda!"
        }
    ];

    const defaultResponse = "I'm just a simple CJP bot. I didn't quite catch that. Could you ask about our 'unemployment' plans or our 'agenda'?";

    const addMessage = (message, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message', sender);
        msgDiv.textContent = message;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const handleSendMessage = () => {
        const userText = chatInput.value.trim().toLowerCase();
        if (!userText) return;

        // Add user message
        addMessage(chatInput.value, 'user');
        chatInput.value = '';

        // Determine bot response
        setTimeout(() => {
            let botReply = defaultResponse;
            for (const item of agendaResponses) {
                if (item.keywords.some(kw => userText.includes(kw))) {
                    botReply = item.response;
                    break;
                }
            }
            addMessage(botReply, 'bot');
        }, 500); // Simulate network delay
    };

    chatSendBtn.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });
});
