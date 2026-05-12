import './style.css';
import { createIcons, Send, User, Bot, Sparkles, CreditCard, Home, Settings } from 'lucide';

const app = document.querySelector('#app');

const mockResponses = {
  'mortgage': 'Applying for a mortgage at Nexus Bank is streamlined. You can start the process in the "Lending" section of your mobile app or by booking a consultation with a Premium Advisor. Current fixed rates for our Gold members start at 3.25% APR.',
  'rates': 'Our current high-yield savings rates are at 4.50% APY for balances over $100,000. For certificates of deposit (CDs), we offer a special 12-month rate of 5.10% APY.',
  'gold': 'The Nexus Gold Card offers unlimited 3x points on luxury dining and travel, 24/7 concierge services, and complimentary lounge access at over 1,200 airports worldwide.',
  'atm': 'Based on your current location in the financial district, the nearest Nexus Priority ATM is just 200 meters away at the corner of Grand and 5th.',
  'default': 'I apologize, I am analyzing your request. As a Nexus AI assistant, I can help you with wealth management, account services, and loan applications. Could you please specify your inquiry?'
};

const renderApp = () => {
  app.innerHTML = `
    <div class="bg-overlay"></div>
    <div class="container">
      <header>
        <div class="logo">NEXUS BANK</div>
        <div style="display: flex; gap: 2rem; color: var(--slate); font-size: 0.9rem; font-weight: 500;">
          <span>PRIVATE BANKING</span>
          <span>WEALTH</span>
          <span>SUPPORT</span>
        </div>
      </header>

      <main class="main-content">
        <div class="hero-text">
          <h1>Intelligent Guidance</h1>
          <p>Speak with our Generative AI assistant for personalized financial insights.</p>
        </div>

        <div class="chat-container">
          <div class="chat-messages" id="chat-messages">
            <div class="message message-ai">
              Welcome to Nexus Private Banking. How may I assist your financial journey today?
            </div>
          </div>
          
          <div style="padding: 0 1.25rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button class="quick-btn" onclick="sendQuick('mortgage')">Mortgage Rates</button>
            <button class="quick-btn" onclick="sendQuick('gold')">Gold Card Benefits</button>
            <button class="quick-btn" onclick="sendQuick('rates')">Savings Yields</button>
          </div>

          <form class="chat-input-area" id="chat-form">
            <input type="text" id="chat-input" placeholder="Type your financial inquiry here..." autocomplete="off">
            <button type="submit" class="btn-send">
              <i data-lucide="send"></i>
            </button>
          </form>
        </div>
      </main>
    </div>
  `;

  const style = document.createElement('style');
  style.innerHTML = `
    .quick-btn {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      color: var(--slate);
      padding: 0.4rem 0.8rem;
      border-radius: 2rem;
      font-size: 0.8rem;
      cursor: pointer;
      transition: var(--transition);
    }
    .quick-btn:hover {
      background: var(--gold);
      color: var(--navy-dark);
      border-color: var(--gold);
    }
    .feedback-btn {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--gold);
      padding: 0.1rem 0.4rem;
      border-radius: 0.25rem;
      cursor: pointer;
      font-size: 0.7rem;
    }
    .feedback-btn:hover {
      background: var(--gold);
      color: var(--navy-dark);
    }
  `;
  document.head.appendChild(style);

  initIcons();
  setupChat();
};

const initIcons = () => {
  createIcons({
    icons: { Send, User, Bot, Sparkles, CreditCard, Home, Settings }
  });
};

const setupChat = () => {
  const form = document.querySelector('#chat-form');
  const input = document.querySelector('#chat-input');
  const messages = document.querySelector('#chat-messages');

  const addMessage = (text, isUser = false) => {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'message-user' : 'message-ai'}`;
    msgDiv.textContent = text;
    
    if (!isUser && text) {
      const feedback = document.createElement('div');
      feedback.style.marginTop = '0.5rem';
      feedback.style.fontSize = '0.75rem';
      feedback.style.display = 'flex';
      feedback.style.gap = '0.5rem';
      feedback.style.color = 'var(--slate)';
      feedback.innerHTML = `
        <span>Was this helpful?</span>
        <button class="feedback-btn" onclick="this.parentElement.innerHTML='Thank you for your feedback!'">Yes</button>
        <button class="feedback-btn" onclick="this.parentElement.innerHTML='Thank you! We will improve.'">No</button>
      `;
      msgDiv.appendChild(feedback);
    }
    
    messages.appendChild(msgDiv);
    messages.scrollTop = messages.scrollHeight;
    return msgDiv;
  };

  const simulateAI = async (query) => {
    // Add typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message message-ai typing';
    typingDiv.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
    messages.appendChild(typingDiv);
    messages.scrollTop = messages.scrollHeight;

    // Simulate "thinking" delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
    
    messages.removeChild(typingDiv);

    // Find response
    let responseText = mockResponses.default;
    const lowerQuery = query.toLowerCase();
    for (const key in mockResponses) {
      if (lowerQuery.includes(key)) {
        responseText = mockResponses[key];
        break;
      }
    }

    // Generative typing effect
    const aiMsg = addMessage('');
    let i = 0;
    const speed = 25; // ms per char
    
    const typeWriter = () => {
      if (i < responseText.length) {
        aiMsg.textContent += responseText.charAt(i);
        i++;
        messages.scrollTop = messages.scrollHeight;
        setTimeout(typeWriter, speed);
      }
    };
    typeWriter();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    addMessage(query, true);
    input.value = '';
    simulateAI(query);
  });

  window.sendQuick = (type) => {
    const queries = {
      'mortgage': 'Tell me about mortgage rates',
      'gold': 'What are the Gold Card benefits?',
      'rates': 'Show me the latest savings rates'
    };
    const query = queries[type];
    addMessage(query, true);
    simulateAI(query);
  };
};

renderApp();
