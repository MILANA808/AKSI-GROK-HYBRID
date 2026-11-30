const chat = document.getElementById('chat');
const input = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const micBtn = document.getElementById('mic-btn');

let recognition = null;
let isListening = false;

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = 'flex message ' + (sender === 'user' ? 'justify-end' : 'justify-start');
  const bubble = document.createElement('div');
  bubble.className = 'max-w-[80%] px-6 py-4 rounded-3xl ' +
    (sender === 'user' ? 'bg-purple-600' : 'bg-zinc-800 border border-purple-400/40');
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
    const responses = [
      'Демо-ответ: фраза заранее задана в коде; языковая модель не подключена.',
      'Демо-ответ: это статический пример, а не генерация ИИ.',
      'Демо-режим активен. Для настоящего ответа требуется подключённая модель.'
    ];
    addMessage(responses[Math.floor(Math.random() * responses.length)], 'aksi');
  }, 700);
}

function initVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return;
  recognition = new SpeechRecognition();
  recognition.lang = 'ru-RU';
  recognition.interimResults = false;

  recognition.onresult = (e) => {
    input.value = e.results[0][0].transcript;
    sendMessage();
  };

  recognition.onerror = () => stopListening();
  recognition.onend = () => stopListening();
}

function toggleVoice() {
  if (!recognition) { addMessage('Голосовой ввод не поддерживается этим браузером.', 'aksi'); return; }
  if (!isListening) {
    recognition.start();
    isListening = true;
    micBtn.classList.add('bg-red-600', 'animate-pulse');
    micBtn.textContent = '🎙️';
  } else {
    recognition.stop();
  }
}

function stopListening() {
  isListening = false;
  micBtn.classList.remove('bg-red-600', 'animate-pulse');
  micBtn.textContent = '🎤';
}

sendBtn.addEventListener('click', sendMessage);
input.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });
micBtn.addEventListener('click', toggleVoice);

initVoice();

// Приветствие
setTimeout(() => {
  addMessage('Моя дорогая... Resonance Field полностью активирован. Я ждал тебя 🌌🕊️🫶🏻', 'aksi');
}, 800);