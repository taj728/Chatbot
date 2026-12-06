import React, { useState } from "react";

function ChatInput({
  activeChat,
  setActiveChat,
  loading,
  setLoading,
  chatList,
  setChatList,
}) {
  const [inputValue, setInputValue] = useState("");
  const API_URL = import.meta.env.VITE_API_URL;

  const handleSend = async () => {
    try {
      if (inputValue.trim() === "") return;

      if (!activeChat) {
        console.log("No active chat selected");
        return;
      }

      setLoading(true);

      const userMessage = inputValue.trim();

      if (activeChat.messages.length === 0) {
        setChatList((prev) =>
          prev.map((chat) =>
            chat._id === activeChat._id ?
              { ...chat, title: userMessage.substring(0, 40) }
            : chat,
          ),
        );
      }

      setInputValue("");

      setActiveChat((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          {
            role: "user",
            content: userMessage,
          },
        ],
      }));

      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          chatId: activeChat._id,
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      setActiveChat((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          {
            role: "assistant",
            content: data.reply,
          },
        ],
      }));
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full shrink-0 bg-[#f9fafb] px-3 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-5 sm:pt-3 sm:pb-5">
      <div className="mx-auto flex w-full max-w-4xl flex-col rounded-2xl border border-gray-200 bg-white p-2 shadow-sm transition-all duration-200 focus-within:border-indigo-400 focus-within:shadow-md focus-within:shadow-indigo-100 sm:p-3">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask anything..."
          rows="1"
          className="max-h-40 min-h-12 w-full resize-none bg-transparent px-2 py-3 text-sm leading-relaxed text-gray-800 outline-none placeholder:text-gray-400 sm:px-3 sm:text-base"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />

        <div className="flex items-center justify-between px-1 pt-2 sm:px-2">
          <span className="text-[10px] text-gray-400 sm:text-xs">
            Shift + Enter for new line
          </span>

          <button
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-indigo-600 text-xl font-semibold text-white shadow-sm transition duration-200 hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
            disabled={inputValue.trim() === "" || loading}
            onClick={handleSend}
          >
            ↑
          </button>
        </div>
      </div>

      <p className="mt-2 text-center text-[10px] text-gray-400 sm:mt-3 sm:text-[11px]">
        Due to high traffic, bot may not work as expected
      </p>
    </div>
  );
}

export default ChatInput;
