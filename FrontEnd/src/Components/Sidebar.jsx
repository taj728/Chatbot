import React, { useContext, useEffect, useState, useRef } from "react";
import AuthContext from "../Context/AuthContext.js";

function Sidebar({
  activeChat,
  setActiveChat,
  chatList,
  setChatList,
  isSidebarOpen,
  setIsSidebarOpen,
}) {
  const name = useContext(AuthContext).user.name;
  const API_URL = import.meta.env.VITE_API_URL;
  const creatingChatRef = useRef(false);
  const [isCreatingChat, setIsCreatingChat] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [renamingChatId, setRenamingChatId] = useState(null);
  const [renameTitle, setRenameTitle] = useState("");

  // To filter chat history based on search
  const filteredChats = chatList.filter((chat) =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  // to get all chats
  async function getAllChats() {
    try {
      const response = await fetch(`${API_URL}/api/chat/all`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      setChatList(data.chats);

      if (data.chats.length > 0) {
        setActiveChat(data.chats[0]);
      } else {
        createNewChat();
      }
    } catch (error) {
      console.error("Error fetching chats:", error);
    }
  }

  useEffect(() => {
    getAllChats();
  }, []);

  // Create New chat
  async function createNewChat() {
    if (activeChat?.messages?.length === 0) return;
    creatingChatRef.current = true;
    setIsCreatingChat(true);

    try {
      const response = await fetch(`${API_URL}/api/chat/createchat`, {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      setChatList((prev) => [data.chat, ...prev]);
      setActiveChat(data.chat);
      setIsSidebarOpen(false);
    } catch (error) {
      console.error("Error creating chat:", error);
    } finally {
      creatingChatRef.current = false;
      setIsCreatingChat(false);
    }
  }

  // Get chat by Id
  async function getChatById(chatId) {
    try {
      const response = await fetch(`${API_URL}/api/chat/${chatId}`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        return;
      }

      setActiveChat(data.chat);
      setIsSidebarOpen(false);
    } catch (error) {
      console.error("Error fetching chat:", error);
    }
  }

  // Handle delete chat

  // Delete Chat
  async function handleDeleteChat(chatId) {
    try {
      // Prevent deleting the last remaining chat
      if (chatList.length <= 1) {
        alert("You must have at least one chat.");
        return;
      }

      // Send delete request to backend
      const response = await fetch(`${API_URL}/api/chat/${chatId}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete chat");
      }

      // Update chatList after successful deletion
      const updatedChatList = chatList.filter((chat) => chat._id !== chatId);

      setChatList(updatedChatList);

      // Check whether the deleted chat is currently active
      if (activeChat?._id === chatId) {
        // Select the latest remaining chat
        const latestChat = updatedChatList[0];

        try {
          const latestResponse = await fetch(
            `${API_URL}/api/chat/${latestChat._id}`,
            {
              method: "GET",
              credentials: "include",
            },
          );

          const latestData = await latestResponse.json();

          if (!latestResponse.ok) {
            throw new Error("Failed to fetch latest chat");
          }

          setActiveChat(latestData.chat);
        } catch (error) {
          console.error("Error loading latest chat:", error);

          // Fallback to the chat available in chatList
          setActiveChat(latestChat);
        }
      }
    } catch (error) {
      console.error("Error deleting chat:", error);
    }
  }

  // Rename a chat
  async function handleRenameChat(chatId) {
    try {
      const response = await fetch(`${API_URL}/api/chat/${chatId}/rename`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ title: renameTitle }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to rename chat");
      }

      setChatList((prev) =>
        prev.map((chat) => (chat._id === chatId ? data.chat : chat)),
      );

      if (activeChat?._id === chatId) {
        setActiveChat(data.chat);
      }

      setRenamingChatId(null);
      setRenameTitle("");
    } catch (error) {
      console.error("Error renaming chat:", error);
    }
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`
              fixed inset-y-0 left-0 z-50
              flex h-dvh w-[85%] max-w-72 shrink-0 flex-col
              border-r border-gray-200 bg-[#f7f8fa]
              px-4 sm:px-5 py-5 sm:py-6 text-gray-800
              transition-transform duration-300
              md:relative md:inset-auto md:z-auto md:h-screen md:w-72 md:max-w-none md:translate-x-0
              ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:hidden"}
            `}
      >
        {/* Logo */}
        <div className="mb-7 sm:mb-9 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            My Bot<span className="text-indigo-600">.</span>
          </h1>

          <button
            className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-200 hover:text-gray-900 cursor-pointer"
            onClick={() => setIsSidebarOpen(false)}
          >
            ☰
          </button>
        </div>

        {/* New Chat */}
        <button
          className={`mb-7 sm:mb-9 flex w-full items-center justify-center gap-3 rounded-xl bg-gray-900 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 ${
            isCreatingChat ?
              "cursor-not-allowed opacity-60"
            : "hover:bg-gray-800 hover:shadow-md active:scale-[0.98] cursor-pointer"
          }`}
          onClick={createNewChat}
          disabled={isCreatingChat}
        >
          <span className="text-xl font-light">+</span>
          {isCreatingChat ? "Creating..." : "New Chat"}
        </button>

        {/* Search */}
        <div className="mb-5 relative">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Recent Chats */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <h2 className="mb-4 px-2 text-xs font-bold uppercase tracking-widest text-gray-400">
            Recent Conversations
          </h2>

          <div className="flex flex-col gap-1.5">
            {filteredChats.map((chat) => (
              <div
                key={chat._id}
                className={`group flex w-full items-center gap-2 rounded-xl px-3.5 py-3 transition duration-200 ${
                  activeChat?._id === chat._id ?
                    "bg-indigo-100 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-200/70 hover:text-gray-900"
                }`}
              >
                {/* Chat Title / Rename Input */}
                {renamingChatId === chat._id ?
                  <form
                    className="flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border border-indigo-200 bg-white p-1 shadow-sm focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleRenameChat(chat._id);
                    }}
                  >
                    <input
                      autoFocus
                      value={renameTitle}
                      onChange={(e) => setRenameTitle(e.target.value)}
                      maxLength={40}
                      className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-sm font-medium text-gray-800 outline-none placeholder:text-gray-400"
                      placeholder="Conversation name"
                    />

                    {/* Save */}
                    <button
                      type="submit"
                      disabled={!renameTitle.trim()}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                      title="Save changes"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m5 12 4 4L19 6"
                        />
                      </svg>
                    </button>

                    {/* Cancel */}
                    <button
                      type="button"
                      onClick={() => {
                        setRenamingChatId(null);
                        setRenameTitle("");
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                      title="Cancel"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m18 6-12 12M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </form>
                : <>
                    {/* Chat Title */}
                    <button
                      className="min-w-0 flex-1 truncate text-left text-sm font-medium cursor-pointer"
                      onClick={() => getChatById(chat._id)}
                    >
                      <span className="mr-2 text-gray-400">◈</span>
                      {chat.title}
                    </button>

                    {/* Rename Button */}
                    <button
                      className="shrink-0 rounded-lg p-2 text-gray-400 hover:bg-indigo-100 hover:text-indigo-600 opacity-100 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                      title="Rename chat"
                      onClick={() => {
                        setRenamingChatId(chat._id);
                        setRenameTitle(chat.title);
                      }}
                    >
                      ✎
                    </button>

                    {/* Delete Button */}
                    <button
                      className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-red-100 hover:text-red-600 opacity-100 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                      title="Delete chat"
                      onClick={() => handleDeleteChat(chat._id)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.8}
                        stroke="currentColor"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 7h12m-10 0V5h8v2m-9 0 1 13h8l1-13M10 11v5m4-5v5"
                        />
                      </svg>
                    </button>
                  </>
                }
              </div>
            ))}
          </div>
          {/* If no new conversation happened  */}
          {chatList.length === 0 && (
            <p className="px-3 py-4 text-sm text-gray-400">
              No conversations yet.
            </p>
          )}
          {/* If no matching conversation matched */}
          {searchQuery && filteredChats.length === 0 && chatList.length > 0 && (
            <p className="px-3 py-4 text-sm text-gray-400">
              No matching conversations.
            </p>
          )}
        </div>

        {/* User Profile */}
        <div className="border-t border-gray-200 pt-4 sm:pt-5">
          <div className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-gray-200/70">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white shadow-sm">
              {name?.[0]?.toUpperCase()}
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-gray-800">
                {name}
              </h3>
              <p className="text-xs text-gray-400">Personal Account</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
