"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useChatStore } from "../../../../lib/store/useChat";
import { useAuthstore } from "@/lib/store/useAuth";
export default function ChatList() {
  const [myChats, setMyChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedUserId, setSelectedUsername, setSelecteduserProfilepic } =
    useChatStore();
  const { onlineUsers } = useAuthstore();

  useEffect(() => {
    Getchatlist();
  }, []);

  const Getchatlist = async () => {
    try {
      setLoading(true);
      const chatresponse = await axios.get(`/api/message/chats`);

      if (Array.isArray(chatresponse.data)) {
        setMyChats(chatresponse.data);
      } else if (chatresponse.data?.chats) {
        setMyChats(chatresponse.data.chats);
      } else {
        setMyChats([]);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch chat list");
      setMyChats([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="p-4 text-slate-400">Loading chats...</p>;
  }

  if (!Array.isArray(myChats) || myChats.length === 0) {
    return (
      <p className="p-4 text-slate-400">
        No chats available. Start a new conversation!
      </p>
    );
  }

  return (
    <ul>
      {myChats.map((chat) => (
        <li
          key={chat.id}
          onClick={() => {
            setSelectedUserId(chat.id),
              setSelectedUsername(chat.name),
              setSelecteduserProfilepic(chat.profilepic);
          }}
          className="flex items-center gap-3 py-2 border-b border-slate-700 cursor-pointer hover:bg-slate-800"
        >
          <img
            src={chat.profilepic != null ? chat.profilepic : "./avatar.jpg"}
            alt={chat.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex flex-col">
            <div className="font-semibold">
              {chat.name}
              {}
            </div>
            <p
              className={`text-xs ${
                onlineUsers.includes(chat.id.toString())
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {onlineUsers.includes(chat.id.toString()) ? "online" : "offline"}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
