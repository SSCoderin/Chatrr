"use client";
import { useAuthstore } from "../../../../lib/store/useAuth";
export default function MyProfile() {
  const { authUser, onlineUsers } = useAuthstore();
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-700">
      <img
        src="./avatar.jpg"
        alt="My avatar"
        className="w-10 h-10 rounded-full"
      />
      <div>
        <h1 className="font-semibold">{authUser?.name}</h1>
        <p
          className={`text-xs ${
            authUser && onlineUsers.includes(authUser.id.toString())
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {authUser && onlineUsers.includes(authUser.id.toString())
            ? "online"
            : "offline"}
        </p>
      </div>
    </div>
  );
}
