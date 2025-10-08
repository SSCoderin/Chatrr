import { create } from "zustand";

export const counter = create((set) => ({
  count: 0,
  login: false,
}));
