import { useEffect } from "react";
import { usePrayerStore } from "../store/prayerStore";
import { useHabitStore } from "../store/habitStore";
import { useIntentionStore, DEFAULT_INTENTIONS } from "../store/intentionStore";
import { useMiftahStore } from "../store/miftahStore";
import { useRefletStore } from "../store/refletStore";

/**
 * Synchronise le Reflet avec les actions du jour en temps réel.
 * Recalcule le profil à chaque changement de prière, habitude, intention ou leçon complétée.
 */
export function useRefletAutoSync() {
  const recalibrateFromInputs = useRefletStore((s) => s.recalibrateFromInputs);
  const completedPrayersCount = usePrayerStore((s) => s.completed.size);
  const completedLessonsCount = useMiftahStore((s) => 
    Object.values(s.progress).filter((p) => p.completedAt).length
  );
  const habits = useHabitStore((s) => s.habits);
  const selectedIntentionId = useIntentionStore((s) => s.selectedIntention);
  const customIntentions = useIntentionStore((s) => s.customIntentions);

  useEffect(() => {
    const intention = selectedIntentionId
      ? [...DEFAULT_INTENTIONS, ...customIntentions].find((i) => i.id === selectedIntentionId)
      : null;

    recalibrateFromInputs(
      habits.map((h) => ({
        name: h.name,
        category: h.category,
        targetPerDay: h.targetPerDay,
        completedToday: h.completedToday,
        streak: h.streak,
        createdAt: h.createdAt,
      })),
      intention || null
    );
  }, [completedPrayersCount, completedLessonsCount, habits, selectedIntentionId, customIntentions, recalibrateFromInputs]);
}
