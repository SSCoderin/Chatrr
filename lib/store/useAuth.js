import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

export const useAuthstore = create((set) => ({
  authUser: null,
  isCheckingAuth: true,

  checkAuth: async () => {
    console.log("Checking auth...");
    try {
      const response = await axios.get("/api/auth/signin");

      if (response.data) {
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
      const authresponse = await axios.get("/api/auth/logout");
      if (authresponse.data) {
        set({ authUser: null });
        toast.success("Logged out successfully");
        window.location.replace("/");
      } else {
        toast.error("Failed to log out");
      }
    } catch (error) {
      console.error("Failed to log out:", error);
      toast.error("Failed to log out");
    }
  },
}));
