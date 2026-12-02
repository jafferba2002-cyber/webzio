// Unregister any old service workers
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (registrations) {
        for (let registration of registrations) {
            registration.unregister();
        }
    });
}

// Chatbot JavaScript
const chatButton = document.getElementById('chat-button');
const chatWindow = document.getElementById('chat-window');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendButton = document.getElementById('send-button');
const homeButton = document.getElementById('home-button');

// Toggle chat window
chatButton.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    chatButton.classList.toggle('active');
    if (chatWindow.classList.contains('active')) {
        chatInput.focus();
    }
});

// Reset chat function
function resetChat() {
    chatMessages.innerHTML = '';

    const welcomeMessage = document.createElement('div');
    welcomeMessage.className = 'message bot';
    welcomeMessage.innerHTML = `
        <div class="message-content">
            👋 Hi! Welcome to Webzio! I'm here to help you with any questions about our web design, hosting, and support services. How can I assist you today?
        </div>
    `;
    chatMessages.appendChild(welcomeMessage);

    const quickReplies = document.createElement('div');
    quickReplies.className = 'quick-replies';
    quickReplies.id = 'initial-quick-replies';
    quickReplies.innerHTML = `
        <button class="quick-reply-btn" data-reply="What services do you offer?">Our Services</button>
        <button class="quick-reply-btn" data-reply="What are your prices?">Pricing</button>
        <button class="quick-reply-btn" data-reply="How do I get started?">Get Started</button>
    `;
    chatMessages.appendChild(quickReplies);

    chatInput.value = '';
}

// Home button click
homeButton.addEventListener('click', () => {
    resetChat();
});

// Chatbot responses
const botResponses = {
    'services': '🌟 We offer three main services:\n\n1. **Web Designing** - Custom, beautiful websites tailored to your brand\n2. **Web Hosting** - Reliable and secure hosting solutions\n3. **After-Services & Updates** - Ongoing support and maintenance\n\nWhich service interests you most?',
    'pricing': '💰 **Our Web Development Plans:**\n\n1️⃣ **Basic Portfolio - ₹650** (+ Domain)\n   • Up to 5 Pages\n   • Animated Backgrounds\n   • Free Subdomain Setup\n\n2️⃣ **Dynamic Business - ₹1,250** (+ Domain)\n   • Chatbot Integration\n   • Social Media & Contact Forms\n   • Click-to-Call & WhatsApp\n\n3️⃣ **E-Commerce - ₹2,500** (+ Domain)\n   • Online Store (150 Products)\n   • Payment Gateway & COD\n   • User Login & Order Admin\n\nContact us for a custom quote! 🚀',
    'contact': '📞 You can reach us through:\n\n**Jaffer Sadiq**\n📧 Email: contact@webzio.xyz\n📱 Phone: 9994736006\n📍 Address: 2/12 A, Gandhi Nagar, Kuniamuthur, Coimbatore - 641008\n\nOr click "Chat on WhatsApp" below to connect instantly!',
    'started': '🚀 Getting started is easy!\n\n1. Tell us about your project\n2. We\'ll discuss your requirements\n3. Get a custom quote\n4. We bring your vision to life!\n\nClick "Get a Quote Today" or contact us directly to begin!',
    'hosting': '🌐 Our web hosting service includes:\n\n✅ 99.9% uptime guarantee\n✅ Fast and secure servers\n✅ 24/7 technical support\n✅ Easy management dashboard\n✅ Regular backups\n\nYour website will always be fast, stable, and online!',
    'design': '🎨 Our web design services include:\n\n✅ Custom, responsive designs\n✅ Modern and beautiful UI/UX\n✅ Mobile-friendly layouts\n✅ Fast loading times\n✅ SEO optimization\n\nWe create websites that captivate your audience!',
    'support': '🛠️ Our support includes:\n\n✅ Regular updates and maintenance\n✅ Security patches\n✅ Content updates\n✅ Technical assistance\n✅ Performance optimization\n\nWe keep your website fresh and performing optimally!',
    'default': '🤔 That\'s a great question! For detailed information about that, I\'d recommend:\n\n1. Checking our Services section above\n2. Contacting us directly at contact@webzio.xyz\n3. Calling us at 9994736006\n\nOur team will be happy to provide specific details!'
};

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text.replace(/\n/g, '<br>');

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    if (message.includes('service') || message.includes('offer') || message.includes('do you do')) {
        return botResponses.services;
    } else if (message.includes('price') || message.includes('cost') || message.includes('how much')) {
        return botResponses.pricing;
    } else if (message.includes('contact') || message.includes('reach') || message.includes('call')) {
        return botResponses.contact;
    } else if (message.includes('start') || message.includes('begin') || message.includes('get started')) {
        return botResponses.started;
    } else if (message.includes('host')) {
        return botResponses.hosting;
    } else if (message.includes('design') || message.includes('website')) {
        return botResponses.design;
    } else if (message.includes('support') || message.includes('update') || message.includes('maintenance')) {
        return botResponses.support;
    } else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return '👋 Hello! How can I help you today?';
    } else if (message.includes('thank')) {
        return '😊 You\'re very welcome! It was my pleasure to help you.\n\nIf you have any more questions about our services, feel free to ask anytime. We\'re here to help make your web dreams come true! ✨\n\n📧 Email: contact@webzio.xyz\n📱 Phone: 9994736006';
    } else {
        return botResponses.default;
    }
}

function handleUserMessage(message) {
    if (!message.trim()) return;

    // Add user message
    addMessage(message, true);
    chatInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Simulate bot response delay
    setTimeout(() => {
        removeTypingIndicator();
        const response = getBotResponse(message);
        addMessage(response);
    }, 800 + Math.random() * 700);
}

// Send button click
sendButton.addEventListener('click', () => {
    handleUserMessage(chatInput.value);
});

// Enter key to send
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleUserMessage(chatInput.value);
    }
});

// Quick reply buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('quick-reply-btn')) {
        const reply = e.target.getAttribute('data-reply');
        handleUserMessage(reply);
        const quickReplies = document.getElementById('initial-quick-replies');
        if (quickReplies) {
            quickReplies.remove();
        }
    }
});

// Email validation for form
const allowedDomains = [
    'gmail.com',
    'outlook.com',
    'hotmail.com',
    'zohomail.in',
    'hotmail.in',
    'hotmail.co.in',
    'jaffersadiq.com'
];

const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        validateEmail(this.value);
    });
}

function validateEmail(email) {
    if (!email) return true;

    const domain = (email.split('@')[1] || '').trim().toLowerCase();
    if (!domain || !allowedDomains.includes(domain)) {
        emailInput.style.borderColor = '#ef4444';
        const errorMsg = document.createElement('div');
        errorMsg.id = 'email-error';
        errorMsg.className = 'text-red-400 text-sm mt-2 ml-1';
        errorMsg.textContent = 'Enter valid mail id';

        const existing = document.getElementById('email-error');
        if (existing) existing.remove();
        emailInput.parentElement.appendChild(errorMsg);
        return false;
    } else {
        emailInput.style.borderColor = '';
        const existing = document.getElementById('email-error');
        if (existing) existing.remove();
        return true;
    }
}

// Form submission: validate, then send to Netlify Forms in the background
const form = document.getElementById('contact-form');
if (form) {
    const statusEl = document.getElementById('form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        if (!email || !validateEmail(email)) {
            alert('Enter valid mail id');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        statusEl.textContent = '';

        try {
            const res = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(new FormData(form)).toString()
            });
            if (!res.ok) throw new Error('Status ' + res.status);
            form.reset();
            statusEl.style.color = '#16a34a';
            statusEl.textContent = 'Thank you! Your message has been sent.';
        } catch (err) {
            statusEl.style.color = '#dc2626';
            statusEl.textContent = 'Sorry, something went wrong. Please try again or contact us on WhatsApp.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }
    });
}
