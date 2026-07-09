import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";
import { usePrayerStore } from "./prayerStore";
import { syncWidgetData } from "../services/widgetService";

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  category: "spiritual" | "physical" | "mental" | "social" | "custom";
  targetPerDay: number;
  completedToday: number;
  streak: number;
  createdAt: string;
}

interface HabitState {
  habits: Habit[];
  lastResetDate: string;
  addHabit: (habit: Omit<Habit, "id" | "completedToday" | "streak" | "createdAt">) => void;
  removeHabit: (id: string) => void;
  toggleHabit: (id: string) => void;
  resetDaily: () => void;
}

const DEFAULT_HABITS: Habit[] = [
  {
    id: "priere-fajr",
    name: "Fajr",
    icon: "prayer",
    color: "#D4A574",
    category: "spiritual",
    targetPerDay: 1,
    completedToday: 0,
    streak: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: "dhikr-matin",
    name: "Dhikr du matin",
    icon: "leaf",
    color: "#4FAA8A",
    category: "spiritual",
    targetPerDay: 1,
    completedToday: 0,
    streak: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: "lecture-quran",
    name: "Lecture Quran",
    icon: "book",
    color: "#235A47",
    category: "spiritual",
    targetPerDay: 1,
    completedToday: 0,
    streak: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: "eau",
    name: "Boire de l'eau",
    icon: "droplet",
    color: "#3B82F6",
    category: "physical",
    targetPerDay: 8,
    completedToday: 0,
    streak: 0,
    createdAt: new Date().toISOString(),
  },
];

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      habits: DEFAULT_HABITS,
      lastResetDate: new Date().toDateString(),

      addHabit: (habit) => {
        const newHabit: Habit = {
          ...habit,
          id: `habit-${Date.now()}`,
          completedToday: 0,
          streak: 0,
          createdAt: new Date().toISOString(),
        };
        set({ habits: [...get().habits, newHabit] });
      },

      removeHabit: (id) => {
        set({ habits: get().habits.filter((h) => h.id !== id) });
      },

      toggleHabit: (id) => {
        const today = new Date().toDateString();
        if (get().lastResetDate !== today) {
          get().resetDaily();
        }

        const nextHabits = get().habits.map((h) => {
          if (h.id !== id) return h;
          const newCompleted = h.completedToday >= h.targetPerDay ? 0 : h.completedToday + 1;
          const isCompleted = newCompleted >= h.targetPerDay;
          return {
            ...h,
            completedToday: newCompleted,
            streak: isCompleted && h.completedToday < h.targetPerDay ? h.streak + 1 : h.streak,
          };
        });

        set({ habits: nextHabits });

        // Synchroniser avec le widget Apple
        const completedPrayers = usePrayerStore.getState().completed;
        const prayersRecord = {
          fajr: completedPrayers.has("fajr"),
          dhuhr: completedPrayers.has("dhuhr"),
          asr: completedPrayers.has("asr"),
          maghrib: completedPrayers.has("maghrib"),
          isha: completedPrayers.has("isha"),
        };
        const maxStreak = nextHabits.length > 0 ? Math.max(0, ...nextHabits.map((h) => h.streak)) : 0;
        syncWidgetData(
          prayersRecord,
          nextHabits.map((h) => ({ id: h.id, name: h.name, completed: h.completedToday >= h.targetPerDay })),
          maxStreak
        );
      },

      resetDaily: () => {
        const today = new Date().toDateString();
        if (get().lastResetDate === today) return;

        set({
          habits: get().habits.map((h) => ({
            ...h,
            completedToday: 0,
            streak: h.completedToday >= h.targetPerDay ? h.streak : 0,
          })),
          lastResetDate: today,
        });
      },
    }),
    {
      name: "jadis-habits",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
