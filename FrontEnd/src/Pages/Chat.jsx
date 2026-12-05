import React from "react";
import { useState } from "react";
import Sidebar from "../Components/Sidebar.jsx";
import ChatHeader from "../Components/ChatHeader.jsx";
import ChatInput from "../Components/ChatInput.jsx";
import ChatMessages from "../Components/ChatMessages.jsx";
function Chat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeChat, setActiveChat] = useState(null);
  const [chatList, setChatList] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#17181d] text-white">
      <Sidebar
        activeChat={activeChat}
        setActiveChat={setActiveChat}
        chatList={chatList}
        setChatList={setChatList}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* <section className="flex flex-1 items-center justify-center px-4">
          <div className="text-center">
            <h1 className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-3xl font-semibold text-transparent md:text-4xl">
              Hello, how can I help you?
            </h1>

            <p className="mt-3 text-sm text-gray-400 md:text-base">
              Your AI assistant powered by Gemini
            </p>
          </div>
        </section> */}
        <ChatMessages
          chats={messages}
          loading={loading}
          activeChat={activeChat}
        />

        <ChatInput
          activeChat={activeChat}
          setActiveChat={setActiveChat}
          chatList={chatList}
          setChatList={setChatList}
          loading={loading}
          setLoading={setLoading}
        />
      </main>
    </div>
  );
}

export default Chat;
