import { useState } from "react";
import VoiceInput from "./VoiceInput";

export default function ChatBot({ data }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const getAnswer = (q) => {
    const lower = q.toLowerCase();

    if (lower.includes("highest")) {
      const max = data.reduce((a, b) =>
        a.collection_inr > b.collection_inr ? a : b
      );
      return `Highest collection is in ${max.tenant}`;
    }

    if (lower.includes("approved")) {
      return `Approved count: ${
        data.filter(d => d.status === "Approved").length
      }`;
    }

    if (lower.includes("rejected")) {
      return `Rejected count: ${
        data.filter(d => d.status === "Rejected").length
      }`;
    }

    return "Try asking about highest, approved or rejected.";
  };

  return (
    <div className="mt-6 text-center">
      <h2 className="text-xl mb-4">🤖 AI Assistant</h2>

      {/* INPUT + BUTTON */}
      <div className="flex justify-center flex-wrap gap-2">
        <input
          className="mt-4 p-3 w-full sm:w-1/2 rounded bg-slate-700 text-white"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something..."
        />

        <button
          onClick={() => setAnswer(getAnswer(question))}
          className="bg-cyan-500 px-4 py-2 rounded hover:bg-cyan-600 transition"
        >
          Ask
        </button>

        <VoiceInput setQuestion={setQuestion} />
      </div>

      {/* ANSWER */}
      <p className="mt-6 text-cyan-400 text-lg">{answer}</p>
    </div>
  );
}