const chatBody = document.getElementById('chat-body');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const launchButton = document.getElementById('launch-chat');
const chatWidget = document.getElementById('chat-widget');

function appendMessage(text, role) {
  const messageElement = document.createElement('div');
  messageElement.className = `message ${role}`;
  messageElement.textContent = text;
  chatBody.appendChild(messageElement);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function showTypingIndicator() {
  const indicator = document.createElement('div');
  indicator.className = 'message bot typing-indicator';
  indicator.textContent = 'Typing...';
  indicator.dataset.typing = 'true';
  chatBody.appendChild(indicator);
  chatBody.scrollTop = chatBody.scrollHeight;
  return indicator;
}

async function sendMessage(message) {
  appendMessage(message, 'user');
  chatInput.value = '';
  chatInput.focus();

  const typingNode = showTypingIndicator();
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    chatBody.removeChild(typingNode);

    if (response.ok && data.reply) {
      appendMessage(data.reply, 'bot');
    } else {
      appendMessage(data.error || 'Sorry, I could not answer that right now.', 'bot');
    }
  } catch (error) {
    chatBody.removeChild(typingNode);
    appendMessage('Connection error. Please try again shortly.', 'bot');
  }
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;
  sendMessage(value);
});

launchButton.addEventListener('click', () => {
  chatWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
  chatInput.focus();
});

window.addEventListener('load', () => {
  appendMessage('Hello! Ask me about product features, instant website responses, integration, or commercial training patterns.', 'bot');
});
