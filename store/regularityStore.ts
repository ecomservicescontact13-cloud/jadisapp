import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";

export interface DailySnapshot {
  date: string; // YYYY-MM-DD
  prayerRate: number;
  habitRate: number;
  intentionRate: number;
  globalScore: number;
}

interface RegularityState {
  history: DailySnapshot[];
  recordSnapshot: (data: Omit<DailySnapshot, "date">) => void;
  getLastDays: (days: number) => DailySnapshot[];
}

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export const useRegularityStore = create<RegularityState>()(
  persist(
    (set, get) => ({
      history: [],

      recordSnapshot: (data) => {
        const date = todayString();
        const history = get().history.filter((h) => h.date !== date);
        history.push({ date, ...data });
        history.sort((a, b) => a.date.localeCompare(b.date));
        // Garder 90 jours max
        if (history.length > 90) {
          history.splice(0, history.length - 90);
        }
        set({ history });
      },

      getLastDays: (days) => {
        const all = get().history.slice().sort((a, b) => a.date.localeCompare(b.date));
        return all.slice(-days);
      },
    }),
    {
      name: "jadis-regularity",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
