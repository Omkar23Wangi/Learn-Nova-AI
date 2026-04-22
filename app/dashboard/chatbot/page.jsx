"use client";
import React, { useEffect, useRef, useState } from "react";
import { BsRobot } from "react-icons/bs";
import { HiMiniPaperAirplane } from "react-icons/hi2";
import { HiOutlinePlus } from "react-icons/hi2";
import ChatMessage from "./_component/ChatMessage";
import { useUser } from "@clerk/nextjs";
import { Info } from "../../_context/Info";
import { GrRobot } from "react-icons/gr";
function ChatbotPage() {
  const [inputValue, setInputValue] = useState("");
  const [chatHistory, setChatHistory] = useState([{
    hideInChat: true,
    role: "model",
    text: Info
  }]);
  const { user, isLoaded } = useUser();
  const inputRef = useRef();
  const ChatbodyRef = useRef();

  const handleNewChat = () => {
    setChatHistory([{
      hideInChat: true,
      role: "model",
      text: Info
    }]);
    setInputValue("");
  };

  const updateHistory = (text, isError = false) => {
    setChatHistory(prev => [...prev.filter(msg => msg.text !== "Thinking..."), { role: "model", text, isError }]);
  };

  const generateResponse = async (chatHistory) => {
    chatHistory = chatHistory.map(({ role, text }) => ({ role, parts: [{ text }] }));
    const requestOption = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: chatHistory })
    };
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_CHATBOT_KEY, requestOption);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error.message || "something went wrong");
      const apiResponseText = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
      updateHistory(apiResponseText);
    } catch (error) {

      updateHistory("Sorry, I encountered an error. Please try again.", true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    setInputValue("");
    if (!userMessage) return;

    setChatHistory((chatHistory) => [
      ...chatHistory,
      { role: "user", text: userMessage },
    ]);

    setTimeout(() => {
      setChatHistory((chatHistory) => [
        ...chatHistory,
        { role: "model", text: "Thinking..." },
      ]);

      generateResponse([...chatHistory, { role: "user", text: `using the details provided above,please address this query: ${userMessage}` }]);
    }, 600);
  };

  useEffect(() => {
    if (ChatbodyRef.current) {
      ChatbodyRef.current.scrollTo({
        top: ChatbodyRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [chatHistory]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-cente">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(87vh-4rem)] w-full">
      <div className="sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-2xl md:text-xl">
            Ask Nova
            <span className="inline-flex ml-1">
              <span className="animate-[dot1_1.5s_infinite] text-gray-200">.</span>
              <span className="animate-[dot2_1.5s_infinite] text-gray-400">.</span>
              <span className="animate-[dot3_1.5s_infinite] text-gray-600">.</span>
              <span className="animate-[dot4_1.5s_infinite] text-black">.</span>
            </span>
          </h2>
          <button
            onClick={handleNewChat}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 text-white rounded-xl hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 text-sm font-medium"
          >
            <HiOutlinePlus className="text-lg" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes dot1 {
          0%, 20% { opacity: 0; }
          30%, 100% { opacity: 1; }
        }
        @keyframes dot2 {
          0%, 40% { opacity: 0; }
          50%, 100% { opacity: 1; }
        }
        @keyframes dot3 {
          0%, 60% { opacity: 0; }
          70%, 100% { opacity: 1; }
        }
        @keyframes dot4 {
          0%, 80% { opacity: 0; }
          90%, 100% { opacity: 1; }
        }
      `}</style>

      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full relative overflow-hidden">
        <div
          ref={ChatbodyRef}
          className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4"
          style={{ scrollBehavior: 'smooth' }}
        >
          <div className="flex gap-3 items-start max-w-[90%] md:max-w-[75%]">
            <div className="p-3 bg-primary text-white rounded-full shadow-lg flex-shrink-0">
              <GrRobot className="text-lg" />
            </div>
            <div className="bg-purple-100 rounded-2xl rounded-tl-sm px-5 py-4 flex-1">
              <p className="font-semibold text-lg mb-1">Hey {user?.fullName}! 👋</p>
              <p className="text-gray-700">How can I help you today? Ask me anything about your courses, learning goals, or get study tips!</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {chatHistory.map((chat, index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
          </div>

          <div className="h-4" />
        </div>

        <div className="sticky bottom-0 left-0 w-full  pt-4 px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border  border-gray-200 flex items-center gap-2 sm:gap-3 hover:shadow-xl transition-shadow duration-300"
          >
            <input
              type="text"
              placeholder="Ask me anything..."
              required
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              ref={inputRef}
              className="flex-1 px-4 py-3 rounded-xl focus:outline-none text-gray-800 placeholder-gray-400 bg-transparent"
            />
            <button
              type="submit"
              disabled={inputValue.trim() === ""}
              className={`p-2 mr-2 sm:p-2 text-white rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                inputValue.trim() !== ""
                  ? "bg-gradient-to-r from-purple-500  to-pink-500 hover:from-pink-500  hover:to-purple-500  hover:shadow-lg hover:scale-105  active:scale-95"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              <HiMiniPaperAirplane className="text-lg sm:text-xl" />
            </button>
          </form>
          <p className="text-xs text-gray-500 text-center mt-3">Nova is here to help with your learning journey</p>
        </div>
      </div>
    </div>
  );
}

export default ChatbotPage;
