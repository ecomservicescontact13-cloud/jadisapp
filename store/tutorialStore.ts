import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";

interface TutorialState {
  hasSeenToday: boolean;
  hasSeenReflet: boolean;
  hasSeenMiftah: boolean;
  hasSeenJardin: boolean;
  hasSeenCommunaute: boolean;
  
  setHasSeenToday: (seen: boolean) => void;
  setHasSeenReflet: (seen: boolean) => void;
  setHasSeenMiftah: (seen: boolean) => void;
  setHasSeenJardin: (seen: boolean) => void;
  setHasSeenCommunaute: (seen: boolean) => void;
  
  skipAllTutorials: () => void;
  resetTutorials: () => void;
}

export const useTutorialStore = create<TutorialState>()(
  persist(
    (set) => ({
      hasSeenToday: false,
      hasSeenReflet: false,
      hasSeenMiftah: false,
      hasSeenJardin: false,
      hasSeenCommunaute: false,

      setHasSeenToday: (seen) => set({ hasSeenToday: seen }),
      setHasSeenReflet: (seen) => set({ hasSeenReflet: seen }),
      setHasSeenMiftah: (seen) => set({ hasSeenMiftah: seen }),
      setHasSeenJardin: (seen) => set({ hasSeenJardin: seen }),
      setHasSeenCommunaute: (seen) => set({ hasSeenCommunaute: seen }),

      skipAllTutorials: () =>
        set({
          hasSeenToday: true,
          hasSeenReflet: true,
          hasSeenMiftah: true,
          hasSeenJardin: true,
          hasSeenCommunaute: true,
        }),

      resetTutorials: () =>
        set({
          hasSeenToday: false,
          hasSeenReflet: false,
          hasSeenMiftah: false,
          hasSeenJardin: false,
          hasSeenCommunaute: false,
        }),
    }),
    {
      name: "jadis-tutorial",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
