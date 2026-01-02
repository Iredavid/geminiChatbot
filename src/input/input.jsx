import { useState } from "react";
import "./input.css";

export function Input({ sendData }) {
  const [message, setMessage] = useState("");

  function userMessage(event) {
    setMessage(event.target.value);
  }
  return (
    <div className="messageBox">
      <div className="fileUploadWrapper" title="File Upload">
        <label htmlFor="file">
          <i className="fi fi-tr-add"></i>
        </label>
        <input type="file" id="file" name="file" />
      </div>
      <input
        placeholder="Message..."
        type="text"
        id="messageInput"
        value={message}
        onChange={userMessage}
      />
      <button
        id="sendButton"
        onClick={() => {
          sendData(message);
          setMessage("");
        }}
      >
        <i className="fi fi-tr-paper-plane-top"></i>
      </button>
    </div>
  );
}
