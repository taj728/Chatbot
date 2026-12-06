import React, { useState } from "react";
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
    <div className="flex h-dvh w-full overflow-hidden bg-[#17181d] text-white">
      <Sidebar
        activeChat={activeChat}
        setActiveChat={setActiveChat}
        chatList={chatList}
        setChatList={setChatList}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <ChatHeader
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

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
