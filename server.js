require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;
app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

// Servon statikisht public/
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Google Translate API
async function translateText(text, target) {
  const url = `https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_TRANSLATE_KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: text, target: target })
  });
  const data = await res.json();
  return data.data.translations[0].translatedText;
}

app.get("/api/translate", async (req, res) => {
  try {
    const { text, target } = req.query;
    if (!text || !target) {
      return res.status(400).json({ error: "Missing text or target" });
    }
    const translated = await translateText(text, target);
    res.json({ translated });
  } catch (err) {
    console.error("❌ Translation error:", err);
    res.status(500).json({ error: "Translation failed" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ ALUSET server running on port ${PORT}`);
});
