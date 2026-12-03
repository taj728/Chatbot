import React from "react";
import MessageBubble from "./MessageBubble";

function ChatMessages() {
  return (
    <div className="min-h-0 flex-1 w-full overflow-y-auto px-4 py-4">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <MessageBubble
          sender="user"
          message="Explain what React is and why we use it."
        />

        <MessageBubble
          sender="ai"
          message="React is a JavaScript library used to build user interfaces. It allows developers to create reusable UI components and efficiently update the interface when data changes."
        />

        <MessageBubble sender="user" message="What are React components?" />

        <MessageBubble
          sender="ai"
          message="Components are independent and reusable pieces of UI. They help us divide an application into smaller, manageable parts."
        />
      </div>
    </div>
  );
}

export default ChatMessages;
