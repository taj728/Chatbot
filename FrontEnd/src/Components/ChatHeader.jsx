import React from "react";

function ChatHeader() {
  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-[#303139] px-6">
      {/* Left Section */}
      <div>
        <h2 className="text-lg font-semibold text-gray-200">My Bot</h2>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-500">
          T
        </button>
      </div>
    </header>
  );
}

export default ChatHeader;
