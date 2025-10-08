import { create } from "zustand";
import axios from "axios";

export const useAuthstore = create((set) => ({
  authUser: null,
  ischeckingauth: true,

  checkAuth: async () => {
    try {
      const reponse = await axios.get("/api/auth/signin");
      if (reponse) {
        set({ authUser: reponse.data, ischeckingauth: false });
      }
    } catch (error) {
      set({ authUser: null, ischeckingauth: false });
    }
  },
}));
