import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 MuslimMind AI — Active & Listening 🌟");
});

app.post("/ask", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "Missing prompt" });

  try {
    const reply = `🤖 رد MuslimMind: تم استقبال سؤالك "${prompt}" وجاري تحليله...`;
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`✅ MuslimMind AI online on port ${port}`));
