import React from "react";

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 py-3">
      {/* Gemini Avatar */}
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
        <span className="text-sm font-bold text-white">✦</span>
      </div>

      {/* Typing Animation */}
      <div className="flex items-center gap-1 rounded-full bg-[#25262d] px-4 py-3">
        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]"></span>

        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]"></span>

        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></span>
      </div>
    </div>
  );
}

export default TypingIndicator;
