import { useEffect } from "react";
import { usePrayerStore } from "../store/prayerStore";
import { useHabitStore } from "../store/habitStore";
import { useIntentionStore } from "../store/intentionStore";
import { useRegularityStore } from "../store/regularityStore";

export default function RegularitySync() {
  const { completed } = usePrayerStore();
  const { habits } = useHabitStore();
  const { selectedIntention } = useIntentionStore();
  const { recordSnapshot } = useRegularityStore();

  useEffect(() => {
    const prayerRate = Math.min(completed.size / 5, 1);
    const totalTarget = habits.reduce((sum, h) => sum + h.targetPerDay, 0);
    const totalDone = habits.reduce((sum, h) => sum + h.completedToday, 0);
    const habitRate = totalTarget > 0 ? Math.min(totalDone / totalTarget, 1) : 0;
    const intentionRate = selectedIntention ? 1 : 0;
    const globalScore = prayerRate * 0.4 + habitRate * 0.35 + intentionRate * 0.25;

    recordSnapshot({
      prayerRate,
      habitRate,
      intentionRate,
      globalScore,
    });
  }, [completed, habits, selectedIntention, recordSnapshot]);

  return null;
}
