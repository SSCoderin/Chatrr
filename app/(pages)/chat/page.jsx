"use client";

import { useState, useEffect, useRef } from "react";
import MyProfile from "./_components/MyProfile";
import ChatList from "./_components/ChatList";
import ContactList from "./_components/ContactList";

export default function Chat() {
  const [activeTab, setActiveTab] = useState("chats");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "other",
      text: "Hello! How are you?",
      avatar: "https://i.pravatar.cc/40?img=1",
    },
    {
      id: 2,
      sender: "me",
      text: "Hi! I'm good, thanks!",
      avatar: "https://i.pravatar.cc/40?img=5",
    },
  ]);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const myChats = [
    {
      id: 1,
      name: "Alice",
      lastMessage: "See you tomorrow!",
      avatar: "https://i.pravatar.cc/40?img=1",
    },
    {
      id: 2,
      name: "Bob",
      lastMessage: "Okay, thanks!",
      avatar: "https://i.pravatar.cc/40?img=2",
    },
    {
      id: 3,
      name: "Charlie",
      lastMessage: "Let's meet later.",
      avatar: "https://i.pravatar.cc/40?img=3",
    },
  ];

  const myContacts = [
    { id: 1, name: "Dave", avatar: "https://i.pravatar.cc/40?img=4" },
    { id: 2, name: "Emma", avatar: "https://i.pravatar.cc/40?img=5" },
    { id: 3, name: "Frank", avatar: "https://i.pravatar.cc/40?img=6" },
  ];

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        sender: "me",
        text: input,
        avatar: "https://i.pravatar.cc/40?img=5",
      },
    ]);
    setInput("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-white">
      <div
        className={`bg-slate-900 text-white md:w-1/3 w-full md:flex flex-col ${
          sidebarOpen ? "block" : "hidden"
        } md:block`}
      >
        <div className="flex justify-between items-center px-4 py-3 border-b border-slate-700 md:hidden">
          <span className="font-bold">Menu</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-orange-500 font-bold"
          >
            Close
          </button>
        </div>

        <MyProfile />
        <div className="flex justify-around border-b border-slate-700 p-2 gap-4">
          <button
            className={`w-full py-2 rounded-md  font-semibold transition-colors duration-300 
      ${
        activeTab === "chats"
          ? "bg-orange-500 bg-opacity-90"
          : "bg-white bg-opacity-20 hover:bg-opacity-40 text-orange-500"
      }`}
            onClick={() => setActiveTab("chats")}
          >
            Chats
          </button>

          <button
            className={`w-full py-2 rounded-md  font-semibold transition-colors duration-300 
      ${
        activeTab === "contacts"
          ? "bg-orange-500 bg-opacity-90"
          : "bg-white bg-opacity-20 hover:bg-opacity-40 text-orange-500"
      }`}
            onClick={() => setActiveTab("contacts")}
          >
            Contacts
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === "chats" ? <ChatList /> : <ContactList />}
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-white">
        <div className="md:hidden flex justify-start p-2 border-b border-slate-300">
          <button
            onClick={() => setSidebarOpen(true)}
            className="bg-orange-500 text-white px-4 py-2 rounded-md"
          >
            Menu
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 max-w-xs px-4 py-2 rounded-lg break-words ${
                msg.sender === "me" ? "self-end flex-row-reverse" : "self-start"
              }`}
            >
              <img
                src={msg.avatar}
                alt="avatar"
                className="w-8 h-8 rounded-full"
              />
              <div
                className={`${
                  msg.sender === "me"
                    ? "bg-orange-500 text-white"
                    : "bg-slate-200 text-slate-900"
                } px-4 py-2 rounded-lg`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-slate-300 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border border-slate-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 text-slate-900 focus:ring-orange-500"
          />
          <button
            onClick={sendMessage}
            className="bg-orange-500 text-white px-8 py-2 rounded hover:bg-orange-600"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
