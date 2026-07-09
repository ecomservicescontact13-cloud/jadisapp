import { useMemo } from "react";
import { useRefletStore } from "../store/refletStore";
import { useHabitStore } from "../store/habitStore";
import { useIntentionStore, DEFAULT_INTENTIONS, Intention } from "../store/intentionStore";
import {
  getDailyScore,
  getTodayFocus,
  getTodayAdvice,
} from "../services/refletProfile";
import type {
  ProfileHistoryEntry,
  RefletProfile,
  RefletDomain,
} from "../types/reflet";

export interface RefletDashboardData {
  profile: RefletProfile | null;
  score: number;
  focus: RefletDomain | null;
  advice: string | null;
  history: ProfileHistoryEntry[];
  completedHabits: number;
  totalHabits: number;
  activeIntention: Intention | undefined;
}

export function useRefletDashboard(): RefletDashboardData {
  const { profile, profileHistory } = useRefletStore();
  const { habits } = useHabitStore();
  const { selectedIntention, customIntentions } = useIntentionStore();

  const score = useMemo(() => getDailyScore(profile), [profile]);
  const focus = useMemo(() => getTodayFocus(profile), [profile]);
  const advice = useMemo(() => getTodayAdvice(profile), [profile]);

  const history = useMemo(
    () =>
      profileHistory
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-14),
    [profileHistory]
  );

  const completedHabits = useMemo(
    () => habits.filter((h) => h.completedToday >= h.targetPerDay).length,
    [habits]
  );
  const totalHabits = Math.max(habits.length, 1);

  const activeIntention = useMemo(
    () =>
      [...DEFAULT_INTENTIONS, ...customIntentions].find(
        (i) => i.id === selectedIntention
      ),
    [selectedIntention, customIntentions]
  );

  return {
    profile,
    score,
    focus,
    advice,
    history,
    completedHabits,
    totalHabits,
    activeIntention,
  };
}
