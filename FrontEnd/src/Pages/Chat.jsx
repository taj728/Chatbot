import React from "react";
import Sidebar from "../Components/Sidebar.jsx";
import ChatHeader from "../Components/ChatHeader.jsx";
import ChatInput from "../Components/ChatInput.jsx";
import ChatMessages from "../Components/ChatMessages.jsx";
function Chat() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#17181d] text-white">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader />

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
        <ChatMessages />

        <ChatInput />
      </main>
    </div>
  );
}

export default Chat;
