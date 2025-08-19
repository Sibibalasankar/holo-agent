// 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
// Voice Recognition
const micButton = document.getElementById('micButton');
const statusEl = document.getElementById('status');
const avatar = document.querySelector('a-image');

let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = false;
recognition.interimResults = false;

// OpenRouter API (replace with your key)
const OPENROUTER_API_KEY = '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';
const AI_MODEL = 'mistralai/mistral-7b-instruct';

// Mic Button Click
micButton.addEventListener('click', () => {
  recognition.start();
  statusEl.textContent = "Listening...";
  avatar.setAttribute('opacity', '1');
});

// Voice Input
recognition.onresult = async (event) => {
  const userText = event.results[0][0].transcript;
  statusEl.textContent = `You: "${userText}"`;

  // Call AI
  const aiResponse = await fetchAIResponse(userText);
  speakResponse(aiResponse);
};

// Fetch AI Response (OpenRouter)
async function fetchAIResponse(prompt) {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: AI_MODEL,
      messages: [
        { role: "system", content: "You are a friendly holographic assistant. Keep responses under 2 sentences." },
        { role: "user", content: prompt }
      ]
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
}

// Speak AI Response
function speakResponse(text) {
  statusEl.textContent = `HoloAgent: "${text}"`;
  const utterance = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(utterance);
}

// Error Handling
recognition.onerror = (event) => {
  statusEl.textContent = `Error: ${event.error}`;
  avatar.setAttribute('opacity', '0');
};