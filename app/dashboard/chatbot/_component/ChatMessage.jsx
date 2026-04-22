"use client"
import React from 'react'
import { BsRobot } from "react-icons/bs";
import { GrRobot } from "react-icons/gr";
function ChatMessage({chat}) {
  if (chat.hideInChat) return null;
  const isBot = chat.role === "model";
  return (
    <div className={`w-full flex my-2 ${isBot ? "justify-start" : "justify-end"}`}>
      {isBot && (
        <div className="flex items-start gap-2 w-[80%] max-w-[80%] overflow-auto scrollbar-hide">
          <span className="p-3 bg-primary text-white rounded-full ">
            <GrRobot />
          </span>
          <div className="bg-purple-100 text-black rounded-2xl px-5 py-4 shadow-md w-full break-words">
            {chat.text}
          </div>
        </div>
      )}
      {!isBot && (
        <div className="flex items-start gap-2  max-w-[80%] justify-end overflow-auto scrollbar-hide">
          <div className="bg-pink-500 text-white rounded-2xl px-4 py-3 shadow-md   w-full break-words text-right ml-auto">
            {chat.text}
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatMessage
