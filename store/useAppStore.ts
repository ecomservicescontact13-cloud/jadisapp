import { create } from "zustand";

interface AppState {
  isLoggedIn: boolean;
  setLoggedIn: (status: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isLoggedIn: false,
  setLoggedIn: (status) => set({ isLoggedIn: status }),
}));
