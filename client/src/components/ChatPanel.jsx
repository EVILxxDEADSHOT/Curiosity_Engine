
import { useState } from "react";
import { sendMessage } from "../api";

export default function ChatPanel() {
  const [topic, setTopic] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const startSession = async () => {
    const res = await sendMessage({ topic, history: "", studentAnswer: null });
    setMessages([{ role: "AI", text: res.data.reply }]);
  };

  const send = async () => {
    const history = messages.map(m => m.role + ": " + m.text).join("\n");
    const res = await sendMessage({ topic, history, studentAnswer: input });

    setMessages([...messages,
      { role: "Student", text: input },
      { role: "AI", text: res.data.reply }
    ]);

    setInput("");
  };

  return (
    <div style={{ padding: 20 }}>
      <input placeholder="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)} />
      <button onClick={startSession}>Start</button>

      <div style={{ height: 250, overflowY: "scroll", border: "1px solid black", marginTop: 10 }}>
        {messages.map((m, i) => (
          <div key={i}><b>{m.role}:</b> {m.text}</div>
        ))}
      </div>

      <input placeholder="Your answer"
        value={input}
        onChange={(e) => setInput(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}
