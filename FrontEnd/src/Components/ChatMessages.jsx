import React from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator.jsx";
import { useEffect, useRef } from "react";
function ChatMessages({ loading, activeChat }) {
  const bottomRef = useRef(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [activeChat?.messages, loading]);

  return (
    <div className="min-h-0 flex-1 w-full overflow-y-auto bg-[#f9fafb] px-5 py-6 scroll-smooth">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        {activeChat?.messages?.map((message, index) => (
          <MessageBubble
            key={index}
            sender={message.role}
            message={message.content}
          />
        ))}

        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export default ChatMessages;
