export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: 'No message' });
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: "Reply in English only. User message: " + message }] }] })
    });
   const data = await r.json();
if (data.error) return res.status(200).json({ reply: 'API Error: ' + data.error.message });
const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, no reply received. Raw: ' + JSON.stringify(data).slice(0,200);
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
