// api/openai.js
import fetch from "node-fetch";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { idea = "", industry = "", tone = "Professional" } = req.body;
  if (!idea) return res.status(400).json({ error: "No idea provided" });

  const prompt = `You are an assistant that creates startup pitch artifacts.
Input idea: ${idea}
Industry: ${industry}
Tone: ${tone}

Return a JSON object EXACTLY with keys: name, tagline, pitch, problem, solution, audience, landing. Values should be short strings. Do not include any other text.`;

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: prompt }
        ],
        max_tokens: 500,
        temperature: 0.8
      })
    });

    const data = await r.json();
    const raw = data.choices?.[0]?.message?.content || "";
    let parsed = {};
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      const start = raw.indexOf("{");
      const end = raw.lastIndexOf("}");
      if (start >= 0 && end > start) {
        parsed = JSON.parse(raw.substring(start, end + 1));
      } else throw e;
    }

    return res.status(200).json(parsed);
  } catch (err) {
    console.error("OpenAI error:", err);
    return res.status(500).json({ error: err.message || "Server error" });
  }
}
