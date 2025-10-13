
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const API_KEY = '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';

// Ruajmë historinë e bisedës në memorie
let conversationHistory = [];

app.post('/chat', async (req, res) => {
  const userMessage = req.body.message;

  // Shto pyetjen e përdoruesit në histori
  conversationHistory.push({ role: "user", content: userMessage });

  // Dërgo kërkesën te OpenAI me të gjithë historinë
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: conversationHistory
    })
  });

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content || "Nuk mora përgjigje.";

  // Shto përgjigjen e chatbot-it në histori
  conversationHistory.push({ role: "assistant", content: reply });

  // Prit historinë vetëm 10 mesazhe të fundit
  if (conversationHistory.length > 10) {
    conversationHistory = conversationHistory.slice(-10);
  }

  res.json({ reply });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
