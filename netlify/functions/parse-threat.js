const { GoogleGenAI } = require("@google/genai");

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
You are a cybersecurity assistant. Analyze the given incident report or phishing email.
Extract:
- Any malicious cryptocurrency address (Bitcoin, Ethereum, or similar) if present.
- A short threat category (1–2 words) such as 'Phishing', 'Malware', 'Scam', etc.

Return ONLY valid JSON with exactly two keys:
- "threatAddress": string or null if none found
- "threatType": string

Do not include any additional text, explanations, or formatting.
`;

exports.handler = async (event, context) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed. Use POST." }) };
  }

  if (!process.env.GEMINI_API_KEY) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: "Server configuration error. Missing API Key." }) };
  }

  let rawLog = "";
  try {
    const body = JSON.parse(event.body);
    rawLog = body.rawLog;
  } catch (err) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid JSON body." }) };
  }

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: rawLog }] }],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.1,
        responseMimeType: "application/json",
      },
    });

    const jsonText = response.text?.trim() || "";
    const extracted = JSON.parse(jsonText);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        threatAddress: extracted.threatAddress || null,
        threatType: extracted.threatType || "Unknown",
      }),
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Failed to parse threat information.", details: error.message }),
    };
  }
};