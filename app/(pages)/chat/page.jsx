"use client";

import { useState, useEffect, useRef } from "react";
import MyProfile from "./_components/MyProfile";
import ChatList from "./_components/ChatList";
import ContactList from "./_components/ContactList";
import ChatSection from "./_components/ChatSection";

export default function Chat() {
  const [activeTab, setActiveTab] = useState("chats");

  const [sidebarOpen, setSidebarOpen] = useState(false);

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

        <ChatSection />
      </div>
    </div>
  );
}
