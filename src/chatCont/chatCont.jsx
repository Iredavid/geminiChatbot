import { useRef, useState, useEffect } from "react";
import { ai } from "../util";
import "./chatCont.css";
import { Card } from "../components";

export function ChatCont({ message }) {
  const chatEle = useRef(null);

  const [chats, setChats] = useState([
    {
      role: "user",
      message: "Hello, gemini",
      id: "1",
    },
    {
      role: "ai",
      message: "Welcome to Gemini!",
      id: "2",
      loading: false,
    },
  ]);

  useEffect(() => {
    if (!message) return;

    async function main() {
      const userId = crypto.randomUUID();
      const loaderId = crypto.randomUUID();
      setChats((chats) => [
        ...chats,
        { role: "user", message, id: userId },
        { role: "ai", message: "", id: loaderId, loading: true }, // loader
      ]);
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: message,
      });
      // Replace loader with AI response
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === loaderId
            ? {
                ...chat,
                message: response.text,
                loading: false,
              }
            : chat
        )
      );
    }
    if (message) main();
  }, [message]);

  useEffect(() => {
    const chatDiv = chatEle.current;
    if (chatDiv) {
      chatDiv.scrollTop = chatDiv.scrollHeight;
    }
  }, [chats]);

  return (
    <div className="chatContainer" ref={chatEle}>
      {chats.map(({ role, message, id, loading }) => {
        return (
          <Card
            key={id}
            role={role}
            message={message}
            chatEle={chatEle}
            loading={loading}
          />
        );
      })}
    </div>
  );
}
