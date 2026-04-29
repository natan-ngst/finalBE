import { useState } from "react";
import api from "../services/api";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question) return;

    setLoading(true);
    setAnswer("");

    try {
      const res = await api.post("/ai/chat", question, {
        headers: { "Content-Type": "text/plain" },
      });

      setAnswer(res.data);
    } catch (err) {
      console.error(err);
      setAnswer("Terjadi error saat mengambil jawaban AI");
    }

    setLoading(false);
  };

  const getInsight = async () => {
    setLoading(true);
    setAnswer("");

    try {
      const res = await api.get("/ai/analysis");
      setAnswer(res.data);
    } catch (err) {
      console.error(err);
      setAnswer("Gagal mengambil insight AI");
    }

    setLoading(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">🤖 AI Assistant</h2>

      {/* INPUT */}
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Tanya sesuatu... (contoh: produk mana yang hampir habis?)"
        className="border p-3 w-full rounded-lg mb-3"
      />

      {/* BUTTON */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={handleAsk}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Ask AI
        </button>

        <button
          onClick={getInsight}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Generate Insight
        </button>
      </div>

      {/* LOADING */}
      {loading && <p>Loading AI...</p>}

      {/* RESULT */}
      {answer && (
        <div className="bg-white p-4 rounded shadow whitespace-pre-line">
          {answer}
        </div>
      )}
    </div>
  );
}
