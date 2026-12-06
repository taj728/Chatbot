import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator.jsx";

function ChatMessages({ loading, activeChat }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [activeChat?.messages, loading]);

  return (
    <div className="min-h-0 w-full flex-1 overflow-y-auto overflow-x-hidden bg-[#f9fafb] px-3 py-4 scroll-smooth sm:px-5 sm:py-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 sm:gap-8">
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
