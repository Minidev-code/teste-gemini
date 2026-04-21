import { useState } from "react";
import { sendMessageToGemini } from "../services/geminiService";

export function useChat(apiKey) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Valida se a API key foi fornecida
  if (!apiKey) {
    console.error("❌ API Key não foi fornecida ao useChat");
  }

  function addUserMessage(text) {
    const userMessage = { role: "user", text, id: Date.now() };
    setMessages((prev) => [...prev, userMessage]);
    return userMessage;
  }

  function addGeminiMessage(text) {
    const geminiMessage = { role: "gemini", text, id: Date.now() + 1 };
    setMessages((prev) => [...prev, geminiMessage]);
  }

  async function sendMessage(text) {
    if (!text.trim()) {
      setError("Digite uma mensagem");
      return;
    }

    if (!apiKey) {
      setError("API Key não configurada");
      return;
    }

    setError(null);
    addUserMessage(text);
    setIsLoading(true);

    try {
      const reply = await sendMessageToGemini(text, apiKey);
      addGeminiMessage(reply);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erro desconhecido";
      setError(errorMsg);
      console.error("❌ Erro no sendMessage:", errorMsg);
    } finally {
      setIsLoading(false);
    }
  }

  function clearChat() {
    setMessages([]);
    setError(null);
  }

  return { messages, isLoading, error, sendMessage, clearChat };
}
