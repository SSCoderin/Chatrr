"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";
export default function ChatList() {
  const [myChats, setMyChats] = useState([]);
  useEffect(() => {
    Getchatlist();
  }, []);

  const Getchatlist = async () => {
    try {
      const chatreponse = await axios.get("/api/message/chats");
      setMyChats(chatreponse.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch chat list");
    }
  };
  return (
    <ul>
      {myChats.map((chat) => (
        <li
          key={chat.id}
          className="flex items-center gap-3 py-2 border-b border-slate-700 cursor-pointer hover:bg-slate-800"
        >
          <img
            src={chat.profilepic != null ? chat.profilepic : "./avatar.jpg"}
            alt={chat.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex flex-col">
            <div className="font-semibold">{chat.name}</div>
            <div className="text-sm text-green-400">online</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
