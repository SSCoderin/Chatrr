import { create } from "zustand";

export const useChatStore = create((set) => ({
  selecteduserprofilepic: null,
  selectedUserId: null,
  selectedUsername: null,
  setSelectedUserId: (id) => set({ selectedUserId: id }),
  setSelectedUsername: (username) => set({ selectedUsername: username }),
  setSelecteduserProfilepic: (pic) => set({ selecteduserprofilepic: pic }),
}));
