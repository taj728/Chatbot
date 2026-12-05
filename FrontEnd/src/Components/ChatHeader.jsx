import React, { useContext } from "react";
import { useNavigate } from "react-router";
import AuthContext from "../Context/AuthContext.js";

function ChatHeader({ isSidebarOpen, setIsSidebarOpen }) {
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  async function handleLogout() {
    try {
      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        console.error(data.message);
        return;
      }

      setUser(null);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  return (
    <header className="flex h-16 sm:h-18 w-full shrink-0 items-center justify-between border-b border-gray-200 bg-white px-3 sm:px-5 lg:px-8 shadow-sm">
      {/* Left Section */}
      <div className="flex items-center gap-2 sm:gap-4">
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
          >
            ☰
          </button>
        )}

        <div className="flex flex-col">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-gray-900">
            My Bot<span className="text-indigo-600">.</span>
          </h2>
          <p className="text-[10px] sm:text-xs text-gray-400">
            Your AI Assistant
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center">
        <button
          className="flex items-center gap-1.5 sm:gap-2 rounded-xl border border-gray-200 bg-white px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-gray-600 transition duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95 cursor-pointer"
          onClick={handleLogout}
        >
          <span>↪</span>
          Logout
        </button>
      </div>
    </header>
  );
}

export default ChatHeader;
