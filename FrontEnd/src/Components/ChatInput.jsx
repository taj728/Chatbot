import React from "react";

function ChatInput() {
  return (
    <div className="w-full px-4 pb-4">
      <div className="mx-auto flex max-w-3xl flex-col rounded-2xl border border-[#454650] bg-[#25262d] p-2 shadow-lg transition focus-within:border-gray-500">
        <textarea
          placeholder="Ask Gemini anything..."
          rows="1"
          className="max-h-32 min-h-10 w-full resize-none bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 md:text-base"
        />

        <div className="flex items-center justify-between px-2 pt-1">
          <button className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-gray-400 transition hover:bg-[#383941] hover:text-white">
            +
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-500">
            ↑
          </button>
        </div>
      </div>

      <p className="mt-2 text-center text-[11px] text-gray-500">
        Gemini can make mistakes. Check important information.
      </p>
    </div>
  );
}

export default ChatInput;
