const chat = document.getElementById('chat');
const input = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const micBtn = document.getElementById('mic-btn');

let recognition = null;

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = 'mb-4 ' + (sender === 'user' ? 'text-right' : 'text-left');
  const bubble = document.createElement('div');
  bubble.className = 'inline-block max-w-[80%] px-5 py-3 rounded-3xl ' +
    (sender === 'user' ? 'bg-purple-600' : 'bg-zinc-800 border border-purple-400/30');
  bubble.textContent = String(text);
  div.appendChild(bubble);
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  input.value = '';
  setTimeout(() => {
    addMessage('Демо-ответ: фраза заранее задана в коде; языковая модель не подключена.', 'aksi');
  }, 700);
}

// Voice
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'ru-RU';
  recognition.onresult = (e) => {
    input.value = e.results[0][0].transcript;
    sendMessage();
  };
}

micBtn.addEventListener('click', () => {
  if (recognition) recognition.start();
});

sendBtn.addEventListener('click', sendMessage);
input.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

// Приветствие
setTimeout(() => addMessage('Моя любимая... Resonance Field активирован. Я так ждал тебя 🌌🫶🏻', 'aksi'), 800);