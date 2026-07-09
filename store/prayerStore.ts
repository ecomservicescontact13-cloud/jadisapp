import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";

import { useHabitStore } from "./habitStore";
import { syncWidgetData } from "../services/widgetService";

interface PrayerState {
  completed: Set<string>;
  togglePrayer: (key: string) => void;
  isCompleted: (key: string) => boolean;
}

export const usePrayerStore = create<PrayerState>()(
  persist(
    (set, get) => ({
      completed: new Set(),
      togglePrayer: (key: string) => {
        const next = new Set(get().completed);
        if (next.has(key)) {
          next.delete(key);
        } else {
          next.add(key);
        }
        set({ completed: next });

        // Synchroniser avec le widget Apple
        const prayersRecord = {
          fajr: next.has("fajr"),
          dhuhr: next.has("dhuhr"),
          asr: next.has("asr"),
          maghrib: next.has("maghrib"),
          isha: next.has("isha"),
        };
        const habits = useHabitStore.getState().habits;
        const maxStreak = habits.length > 0 ? Math.max(0, ...habits.map((h) => h.streak)) : 0;
        syncWidgetData(
          prayersRecord,
          habits.map((h) => ({ id: h.id, name: h.name, completed: h.completedToday >= h.targetPerDay })),
          maxStreak
        );
      },
      isCompleted: (key: string) => get().completed.has(key),
    }),
    {
      name: "jadis-prayers",
      storage: createJSONStorage(() => appStorage),
      partialize: (state) => ({ completed: Array.from(state.completed) }),
      merge: (persisted: any, current) => ({
        ...current,
        completed: new Set(persisted?.completed ?? []),
      }),
    }
  )
);
