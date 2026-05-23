export default function VoiceInput({ setQuestion }) {

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser (use Chrome)");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setQuestion(text); // 👈 THIS fills input
    };

    recognition.onerror = (event) => {
      console.error("Voice error:", event.error);
      alert("Voice recognition failed. Try again.");
    };
  };

  return (
    <button
      onClick={startListening}
      className="bg-cyan-500 px-4 py-2 rounded ml-2 hover:bg-cyan-600 transition"
    >
      🎤 Speak
    </button>
  );
}