import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";
import { usePrayerStore } from "./prayerStore";
import { useMiftahStore, LESSONS } from "./miftahStore";
import {
  RefletDomain,
  RefletAnswer,
  RefletProfile,
  HabitInput,
  IntentionInput,
  RefletQuestion,
  ProfileHistoryEntry,
} from "../types/reflet";
import { DOMAINS, DOMAIN_LABELS, ARCHETYPES } from "../data/refletArchetypes";
import { REFLET_QUESTIONS, DAILY_QUIZ_QUESTIONS } from "../data/refletQuestions";
import {
  computeProfile,
  computeRecalibratedProfile,
  getDailyScore,
  getTodayFocus,
  getTodayAdvice,
} from "../services/refletProfile";

export type {
  RefletDomain,
  RefletAnswer,
  RefletProfile,
  HabitInput,
  IntentionInput,
  RefletQuestion,
  ProfileHistoryEntry,
} from "../types/reflet";

export { DOMAINS, DOMAIN_LABELS, ARCHETYPES } from "../data/refletArchetypes";
export { REFLET_QUESTIONS, DAILY_QUIZ_QUESTIONS } from "../data/refletQuestions";

interface RefletState {
  hasCompletedOnboarding: boolean;
  hasCreatedAccount: boolean;
  answers: RefletAnswer[];
  profile: RefletProfile | null;
  lastRecalibratedAt: string | null;
  dailyAnswers: Record<string, RefletAnswer[]>;
  profileHistory: ProfileHistoryEntry[];
  mood: string | null;
  user: { email: string; name: string; isAdmin: boolean } | null;
  
  // Widget display settings
  showFajrAlarm: boolean;
  showDhikrCounter: boolean;
  showFocusColere: boolean;
  showRituelSoir: boolean;
  
  setMood: (mood: string) => void;
  answerQuestion: (questionId: string, optionIndex: number) => void;
  completeOnboarding: () => void;
  createAccount: () => void;
  exploreWithoutAccount: () => void;
  login: (email: string, name?: string) => void;
  logout: () => void;
  resetOnboarding: () => void;
  toggleSectionVisibility: (section: "fajrAlarm" | "dhikrCounter" | "focusColere" | "rituelSoir") => void;
  recalibrateProfile: (habits: HabitInput[], intention?: IntentionInput | null) => void;
  recalibrateFromInputs: (habits: HabitInput[], intention?: IntentionInput | null) => void;
  answerDailyQuestion: (questionId: string, optionIndex: number) => void;
  hasAnsweredDailyQuiz: (date?: string) => boolean;
  getDailyQuizForDate: (date?: string) => RefletQuestion[];
  getProfileHistory: (days?: number) => ProfileHistoryEntry[];
  recordProfileSnapshot: () => void;
  getDailyScore: () => number;
  getTodayFocus: () => RefletDomain | null;
  getTodayAdvice: () => string | null;
}

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function seededRandom(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) / 2147483647;
}

function shuffleWithSeed<T>(array: T[], seed: string): T[] {
  const copy = [...array];
  let random = seededRandom(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    random = (random * 9301 + 49297) % 233280;
    const j = Math.floor((random / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const useRefletStore = create<RefletState>()(
  persist(
    (set, get) => ({
      hasCompletedOnboarding: false,
      hasCreatedAccount: false,
      answers: [],
      profile: null,
      lastRecalibratedAt: null,
      dailyAnswers: {},
      profileHistory: [],
      mood: null,
      user: null,

      // Widget display settings default to true
      showFajrAlarm: true,
      showDhikrCounter: true,
      showFocusColere: true,
      showRituelSoir: true,

      setMood: (mood) => set({ mood }),

      answerQuestion: (questionId, optionIndex) => {
        const answers = get().answers.filter((a) => a.questionId !== questionId);
        answers.push({ questionId, optionIndex });
        set({ answers });
      },

      completeOnboarding: () => {
        const profile = computeProfile(get().answers);
        set({ profile });
        get().recordProfileSnapshot();
      },

      createAccount: () => {
        set({ hasCreatedAccount: true, hasCompletedOnboarding: true });
      },

      exploreWithoutAccount: () => {
        set({ hasCompletedOnboarding: true });
      },

      login: (email: string, name: string = "Voyageur") => {
        const trimmed = email.toLowerCase().trim();
        const isAdmin = trimmed === "issamboussalah131@gmail.com" || trimmed === "admin" || trimmed === "admin@jadis.app";
        set({
          user: {
            email,
            name: isAdmin ? "Administrateur" : name,
            isAdmin,
          },
          hasCreatedAccount: true,
          hasCompletedOnboarding: true,
        });
      },

      logout: () => {
        set({
          user: null,
          hasCreatedAccount: false,
          hasCompletedOnboarding: false,
          answers: [],
          profile: null,
          dailyAnswers: {},
        });
      },

      toggleSectionVisibility: (section) => {
        if (section === "fajrAlarm") set((state) => ({ showFajrAlarm: !state.showFajrAlarm }));
        else if (section === "dhikrCounter") set((state) => ({ showDhikrCounter: !state.showDhikrCounter }));
        else if (section === "focusColere") set((state) => ({ showFocusColere: !state.showFocusColere }));
        else if (section === "rituelSoir") set((state) => ({ showRituelSoir: !state.showRituelSoir }));
      },

      recalibrateFromInputs: (habits, intention) => {
        const today = todayString();
        const dailyAnswers = get().dailyAnswers[today] || [];
        
        const completedPrayersCount = usePrayerStore.getState().completed.size;
        const miftahProgress = useMiftahStore.getState().progress;
        const completedLessons = Object.values(miftahProgress)
          .filter((p) => p.completedAt)
          .map((p) => {
            const lesson = LESSONS.find((l) => l.id === p.lessonId);
            return { id: p.lessonId, category: lesson?.category || "islamic" };
          });

        const profile = computeRecalibratedProfile(
          get().answers,
          habits,
          intention,
          dailyAnswers,
          completedPrayersCount,
          completedLessons
        );
        set({ profile, lastRecalibratedAt: new Date().toISOString() });
      },

      recalibrateProfile: (habits, intention) => {
        get().recalibrateFromInputs(habits, intention);
        get().recordProfileSnapshot();
      },

      resetOnboarding: () => {
        set({
          hasCompletedOnboarding: false,
          hasCreatedAccount: false,
          answers: [],
          profile: null,
          lastRecalibratedAt: null,
          dailyAnswers: {},
          profileHistory: [],
          user: null,
        });
      },

      answerDailyQuestion: (questionId, optionIndex) => {
        const date = todayString();
        const dayAnswers = get().dailyAnswers[date] || [];
        const filtered = dayAnswers.filter((a) => a.questionId !== questionId);
        filtered.push({ questionId, optionIndex });
        set({
          dailyAnswers: { ...get().dailyAnswers, [date]: filtered },
        });
      },

      hasAnsweredDailyQuiz: (date = todayString()) => {
        const dayAnswers = get().dailyAnswers[date];
        return !!dayAnswers && dayAnswers.length >= 3;
      },

      getDailyQuizForDate: (date = todayString()) => {
        const shuffled = shuffleWithSeed(DAILY_QUIZ_QUESTIONS, date);
        return shuffled.slice(0, 3);
      },

      getProfileHistory: (days = 30) => {
        const all = get().profileHistory.slice().sort((a, b) => a.date.localeCompare(b.date));
        return days > 0 ? all.slice(-days) : all;
      },

      getDailyScore: () => getDailyScore(get().profile),

      getTodayFocus: () => getTodayFocus(get().profile),

      getTodayAdvice: () => getTodayAdvice(get().profile),

      recordProfileSnapshot: () => {
        const profile = get().profile;
        if (!profile) return;
        const date = todayString();
        const history = get().profileHistory.filter((h) => h.date !== date);
        history.push({ date, profile });
        history.sort((a, b) => a.date.localeCompare(b.date));
        if (history.length > 90) {
          history.splice(0, history.length - 90);
        }
        set({ profileHistory: history });
      },
    }),
    {
      name: "jadis-reflet-v2",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
