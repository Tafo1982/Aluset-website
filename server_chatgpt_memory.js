require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json({ limit: "32kb" }));

// Ruajmë historinë e bisedës në memorie
let conversationHistory = [];

app.post("/chat", async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      reply: "Chat është i çaktivizuar përkohësisht. Kontaktoni ALUSET.",
    });
  }

  const userMessage =
    typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!userMessage || userMessage.length > 4000) {
    return res.status(400).json({ reply: "Mesazhi nuk është i vlefshëm." });
  }

  conversationHistory.push({ role: "user", content: userMessage });

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: conversationHistory,
      }),
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Nuk mora përgjigje.";

    conversationHistory.push({ role: "assistant", content: reply });
    if (conversationHistory.length > 10) {
      conversationHistory = conversationHistory.slice(-10);
    }

    res.json({ reply });
  } catch {
    res.status(502).json({
      reply: "Na ndjeni, ka ndodhur një problem teknik. Ju lutem kontaktoni 075 333 024.",
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
