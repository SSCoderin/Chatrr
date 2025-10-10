"use client";
import { XCircle } from "lucide-react";
import { useChatStore } from "../../../../lib/store/useChat";
import { useAuthstore } from "@/lib/store/useAuth";
export default function ChatHeader() {
  const {
    selectedUserId,
    selectedUsername,
    setSelectedUserId,
    selecteduserprofilepic,
  } = useChatStore();
  const { onlineUsers } = useAuthstore();

  return (
    <header className="flex justify-between items-center border-b border-gray-300 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <img
          src={
            selecteduserprofilepic != null
              ? selecteduserprofilepic
              : "./avatar.jpg"
          }
          alt="avatar"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="text-gray-900 font-semibold text-lg">
          {selectedUsername}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span
            className={`w-3 h-3 rounded-full ${
              onlineUsers.includes(selectedUserId.toString())
                ? "bg-green-500"
                : "bg-gray-400"
            }`}
          ></span>
          <span className="text-gray-700 text-sm">
            {onlineUsers.includes(selectedUserId.toString())
              ? "Online"
              : "Offline"}
          </span>
        </div>

        <button
          onClick={() => {
            setSelectedUserId(null);
          }}
          className="p-1 hover:bg-gray-200 rounded-full transition"
        >
          <XCircle className="w-6 h-6 text-red-500 " />
        </button>
      </div>
    </header>
  );
}
