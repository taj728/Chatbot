import React from "react";
import ReactMarkdown from "react-markdown";
function MessageBubble({ message, sender }) {
  return (
    <div
      className={`flex w-full ${
        sender === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-7 md:max-w-[75%] md:text-base ${
          sender === "user" ?
            "rounded-br-sm bg-[#303139] text-gray-100"
          : "text-black"
        }`}
      >
        {sender === "user" ? message : <ReactMarkdown>{message}</ReactMarkdown>}
      </div>
    </div>
  );
}

export default MessageBubble;
