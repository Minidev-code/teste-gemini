const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent";

export async function sendMessageToGemini(message, apiKey) {
  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: message }],
        },
      ],
    }),
  });

  const data = await response.json();
  
  console.log("Resposta da API:", data);

  if (!response.ok) {
    throw new Error(`Erro na API: ${response.status} - ${data.error?.message || JSON.stringify(data)}`);
  }

  if (!data.candidates || !data.candidates[0]) {
    throw new Error("Resposta inválida: sem candidates");
  }

  return data.candidates[0].content.parts[0].text;
}
