import React from "react";

function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col bg-[#202127] px-4 py-5 text-white">
      {/* Logo */}
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-wide">My Bot</h1>

        <button className="rounded-lg p-2 text-gray-400 transition hover:bg-[#303139] hover:text-white">
          ☰
        </button>
      </div>

      {/* New Chat */}
      <button className="mb-8 flex w-fit items-center gap-3 rounded-full bg-[#303139] px-4 py-3 text-sm font-medium text-gray-200 transition hover:bg-[#3b3c45]">
        <span className="text-xl">+</span>
        New Chat
      </button>

      {/* Recent Chats */}
      <div className="flex-1 overflow-y-auto">
        <h2 className="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Recent
        </h2>
      </div>

      {/* User Profile */}
      <div className="border-t border-[#383941] pt-4">
        <div className="flex cursor-pointer items-center gap-3 rounded-lg p-2 transition hover:bg-[#303139]">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-semibold">
            T
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-medium">My Account</h3>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
