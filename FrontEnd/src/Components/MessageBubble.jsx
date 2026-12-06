import React from "react";
import ReactMarkdown from "react-markdown";

function MessageBubble({ message, sender }) {
  return (
    <div
      className={`flex w-full min-w-0 ${
        sender === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`min-w-0 max-w-[95%] overflow-hidden break-words rounded-2xl px-3 py-3 text-sm leading-7 sm:max-w-[85%] sm:px-5 md:max-w-[75%] md:text-base ${
          sender === "user" ?
            "rounded-br-sm bg-[#303139] text-gray-100"
          : "text-black"
        }`}
      >
        {sender === "user" ?
          message
        : <div className="min-w-0 break-words [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-gray-100 [&_pre]:p-3 [&_code]:break-words [&_a]:break-all">
            <ReactMarkdown>{message}</ReactMarkdown>
          </div>
        }
      </div>
    </div>
  );
}

export default MessageBubble;
