import { useEffect, useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");

  const username = localStorage.getItem("username");

  // load messages
  const loadMessages = async () => {
    // Gọi API động
    const res = await fetch(`${import.meta.env.VITE_API_URL}:3002/chat/messages`);
    const data = await res.json();
    setMessages(data);
  };

  // send message
  const sendMessage = async () => {
    if (!input) return;

    // Gọi API động
    await fetch(`${import.meta.env.VITE_API_URL}:3002/chat/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username,
        content: input
      })
    });

    setInput("");
    loadMessages();
  };

  // load khi mở trang
  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Chat App</h2>

      {/* list chat */}
      <div style={{ minHeight: 300 }}>
        {messages.map((msg, index) => (
          <p key={index}>
            <b>{msg.username}</b>: {msg.content}
          </p>
        ))}
      </div>

      {/* input */}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập tin nhắn..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}