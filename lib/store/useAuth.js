import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

export const useAuthstore = create((set, get) => ({
  authUser: null,
  isCheckingAuth: true,
  socket: null,
  onlineUsers: [],

  checkAuth: async () => {
    console.log("Checking auth...");
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/signin`
      );

      if (response.data) {
        get().connectSocket();
        set({ authUser: response.data, isCheckingAuth: false });
      } else {
        set({ authUser: null, isCheckingAuth: false });
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      toast.error("Auth check failed");
      set({ authUser: null, isCheckingAuth: false });
    }
  },
  logout: async () => {
    try {
      console.log("Logging out...");
      const authresponse = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/logout`
      );
      if (authresponse.data) {
        get().disconnectSocket();
        set({ authUser: null });
        toast.success("Logged out successfully");
        window.location.href = "/";
      } else {
        toast.error("Failed to log out");
      }
    } catch (error) {
      console.error("Failed to log out:", error);
      toast.error("Failed to log out");
    }
  },
  connectSocket: () => {
    const { authUser, socket } = get();
    if (!authUser || (socket && socket.connected)) return;

    const newSocket = io(process.env.BASE_URL || "http://localhost:3000", {
      path: "/api/socket",
      withCredentials: true,
    });

    newSocket.on("connect", () => {
      console.log("Socket connected:", newSocket.id);
    });

    newSocket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });

    newSocket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
      set({ socket: null, onlineUsers: [] });
    });

    set({ socket: newSocket });
  },

  disconnectSocket: () => {
    const { socket } = get();
    if (socket) {
      socket.removeAllListeners();
      socket.disconnect();
      set({ socket: null, onlineUsers: [] });
      console.log("Socket disconnected on logout");
    }
  },
}));
