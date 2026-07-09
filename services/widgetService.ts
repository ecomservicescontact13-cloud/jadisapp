import { Platform } from "react-native";

// App Group identifier for Jadis iOS Widgets
const APP_GROUP_ID = "group.com.jadis.widget";

export interface WidgetSyncData {
  prayers: Record<string, boolean>; // e.g. { fajr: true, dhuhr: false, ... }
  habitsProgress: number; // e.g. 0.75 (75% completed)
  streakDays: number;
  lastUpdated: string;
}

/**
 * Synchronise les données de l'application avec le Widget iOS natif (Apple Widget)
 */
export async function syncWidgetData(
  prayers: Record<string, boolean>,
  habits: Array<{ id: string; name: string; completed: boolean }>,
  streakDays: number
): Promise<void> {
  const completedHabitsCount = habits.filter((h) => h.completed).length;
  const habitsProgress = habits.length > 0 ? completedHabitsCount / habits.length : 0;

  const dataToSync: WidgetSyncData = {
    prayers,
    habitsProgress,
    streakDays,
    lastUpdated: new Date().toISOString(),
  };

  console.log("[WidgetService] Synchronisation des données du widget...", dataToSync);

  if (Platform.OS !== "ios") {
    return;
  }

  try {
    // Dynamic import to avoid crashes on platforms where the library might not be linked yet
    const SharedGroupPreferences = require("react-native-shared-group-preferences");
    await SharedGroupPreferences.setItem("jadis_widget_data", dataToSync, APP_GROUP_ID);
    console.log("[WidgetService] Synchronisation réussie pour iOS App Group.");
  } catch (error) {
    // Fallback log (doesn't block the app if App Groups are not configured in provisioning profiles yet)
    console.warn(
      "[WidgetService] Échec de la synchronisation UserDefaults partagés. Assurez-vous d'activer les App Groups dans Xcode.",
      error
    );
  }
}
