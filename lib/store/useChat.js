import { create } from "zustand";

export const useChatStore = create((set) => ({
  selectedUserId: null,
  selectedUsername: null,
  setSelectedUserId: (id) => set({ selectedUserId: id }),
  setSelectedUsername: (username) => set({ selectedUsername: username }),
}));
