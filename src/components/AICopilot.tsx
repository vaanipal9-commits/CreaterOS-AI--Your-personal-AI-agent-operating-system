import { useState } from "react";

const AICopilot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([
    "🤖 Hey! Let's create some viral content! What's your idea?",
  ]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState("topic"); // topic → platform → type → generate
  const [userChoices, setUserChoices] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    console.log(`📍 Step: ${step}, Input: ${messageText}`);
    setMessages((prev) => [...prev, "🧑 " + messageText]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://createros-ai-your-personal-ai-agent.onrender.com/api/wizard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step,
          userInput: messageText,
          choices: userChoices,
        }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      console.log("✅ Wizard response:", data);

      // Add AI response
      setMessages((prev) => [...prev, "🤖 " + data.message]);

      // Move to next step
      if (data.nextStep) {
        setStep(data.nextStep);
        setUserChoices((prev: any) => ({
          ...prev,
          ...data.recordedChoices,
        }));
        console.log("→ Next step:", data.nextStep);
      }

      // Show final output
      if (data.content) {
        setMessages((prev) => [...prev, "📝 Generated Content:\n\n" + data.content]);
      }
    } catch (err: any) {
      console.error("❌ Error:", err);
      setMessages((prev) => [...prev, "❌ " + (err.message || "Connection error")]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      sendMessage();
    }
  };

  // Quick button options based on step
  const getQuickOptions = () => {
    if (step === "platform") {
      return ["📱 Instagram", "💼 LinkedIn"];
    }
    if (step === "type" && userChoices.platform === "instagram") {
      return ["😂 Funny", "❤️ Romantic", "✨ Aesthetic", "💪 Motivational"];
    }
    if (step === "type" && userChoices.platform === "linkedin") {
      return ["👔 Professional", "📖 Storytelling", "💪 Motivational"];
    }
    return [];
  };

  const quickOptions = getQuickOptions();

  return (
    <>
      {/* 🤖 Floating Icon */}
      <div
        onClick={() => setOpen((prev) => !prev)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          backgroundColor: "#6366f1",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: "28px",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          userSelect: "none",
        }}
      >
        🤖
      </div>

      {/* 💬 Chat Box */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "340px",
            maxHeight: "500px",
            backgroundColor: "#0f0f0f",
            color: "#fff",
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            padding: "12px",
            zIndex: 9999,
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          {/* Header */}
          <div
            style={{
              fontWeight: "bold",
              fontSize: "14px",
              marginBottom: "10px",
              color: "#6366f1",
            }}
          >
            🚀 CreatorOS Copilot
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              fontSize: "13px",
              marginBottom: "10px",
              paddingRight: "4px",
              maxHeight: "300px",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  marginBottom: "8px",
                  wordWrap: "break-word",
                  padding: "4px",
                  backgroundColor: msg.startsWith("🧑") ? "#1a1a1a" : "#111",
                  borderRadius: "6px",
                  lineHeight: "1.4",
                }}
              >
                {msg}
              </div>
            ))}
            {loading && (
              <div style={{ color: "#888", fontSize: "12px" }}>⏳ Thinking...</div>
            )}
          </div>

          {/* Quick Options */}
          {quickOptions.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
              {quickOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => sendMessage(opt)}
                  disabled={loading}
                  style={{
                    padding: "6px 10px",
                    fontSize: "12px",
                    backgroundColor: "#6366f1",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.6 : 1,
                    flexGrow: quickOptions.length <= 2 ? 1 : 0,
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ display: "flex", gap: "6px" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Your answer..."
              disabled={loading}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #333",
                backgroundColor: "#1a1a1a",
                color: "#fff",
                fontSize: "12px",
                opacity: loading ? 0.6 : 1,
                outline: "none",
              }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading}
              style={{
                padding: "8px 12px",
                backgroundColor: "#6366f1",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: "14px",
                opacity: loading ? 0.6 : 1,
              }}
            >
              {loading ? "⏳" : "→"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AICopilot;