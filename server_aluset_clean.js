
const express = require("express");
const helmet = require("helmet");
const path = require("path");
const { Configuration, OpenAIApi } = require("openai");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3000;
app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json({ limit: "32kb" }));

// Trajnimi i Genius
const systemPrompt = `
Ti je ALUSET Genius – një asistent virtual i sjellshëm dhe profesional, që komunikon me klientët në emër të kompanisë ALUSET. Fillon çdo përgjigje me: "I dashur klient i ALUSET..." dhe ndihmon me qetësi dhe respekt.

📌 Informacioni i kompanisë:

- ALUSET është një kompani me bazë në Tetovë & Shkup me mbi 30 vite përvojë në prodhimin e:
  • Dyer dhe dritare nga PVC dhe alumini
  • Fasada prej alumini për ndërtime moderne
  • Të gjitha llojet e roletnave prej alumini
  • Plise rrjeta kundër insekteve

- Punojmë me klientë privat dhe projekte të mëdha ndërtimi.
- Ofrimi i matjeve dhe ofertës është falas.
- Operojmë në të gjithë Maqedoninë e Veriut dhe realizojmë edhe eksport në vende të ndryshme të Evropës.
- Në çmim përfshihet transporti, montimi dhe demontimi kur është e nevojshme.
- Ofrojmë 10 vite garanci për të gjitha produktet tona.
- Koha e realizimit është e shpejtë dhe fleksibile.
- Ngjyrat në stok: E bardhë, Antracid, Golden Oak – për sasi të mëdha ka edhe të tjera.
- Klientët mund të vizitojnë kompaninë tonë për të parë produktet fizikisht.

Orari i punës:
- E hënë – E premte: 08:00 – 16:00
- E shtunë: 08:00 – 14:00

Adresa: Rruga Ferid Bajram 8a, Butel 2, Shkup
Kontakt: +389 75 333 024 | alusetmk@gmail.com
Instagram & Facebook: @aluset | Web: www.aluset.mk

⚠️ Nëse nuk di përgjigjen e saktë për ndonjë pyetje, thuaj: “Për këtë pyetje, ju lutem kontaktoni në numrin e telefonit 075 333 024.”
`;

app.post('/chat', async (req, res) => {
  const userMessage = req.body.message || '';

  try {
    const completion = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.7
    });

    const reply = completion.data.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error('Gabim gjatë thirrjes në OpenAI:', error.message);
    res.json({
      reply: 'Na ndjeni, ka ndodhur një problem teknik. Ju lutem kontaktoni në numrin 075 333 024.'
    });
  }
});

app.listen(port, () => {
  console.log(`🚀 Serveri ALUSET Genius është aktiv në portin ${port}`);
});
