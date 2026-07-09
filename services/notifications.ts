import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Configure how notifications are handled when the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const SPIRITUAL_REMINDERS = [
  "Prends un instant pour respirer et dire 'Alhamdulillah' pour cette journée.",
  "Le Prophète ﷺ a dit : 'Le rappel d'Allah apaise les cœurs.'",
  "As-tu pris le temps d'écrire ton intention du jour aujourd'hui ?",
  "Un petit geste de bonté envers un proche est une aumône bénie.",
  "Rappelle-toi de faire une pause de 3 respirations conscientes.",
  "La constance dans les petites actions est aimée d'Allah.",
  "Prends soin de ton corps aujourd'hui, bois un verre d'eau en conscience.",
  "Pense à dire un mot doux ou à sourire à quelqu'un autour de toi.",
  "Une bonne intention transforme une habitude ordinaire en acte d'adoration.",
  "Fais l'effort d'éteindre tes écrans quelques minutes pour méditer.",
  "Le souvenir d'Allah est la clé de la sakina (sérénité).",
  "Rappelle-toi de prier en temps et en heure pour garder ton équilibre.",
];

/**
 * Request notification permissions from the user.
 */
export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === "web") return false;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    console.log("[Notifications] Permissions de notifications refusées.");
    return false;
  }

  console.log("[Notifications] Permissions de notifications accordées.");
  return true;
}

/**
 * Schedule spiritual reminders every 2 hours (12 distinct reminders in a 24h cycle).
 */
export async function schedulePeriodicReminders(): Promise<void> {
  if (Platform.OS === "web") return;

  // Clear existing to avoid duplicate scheduling
  await Notifications.cancelAllScheduledNotificationsAsync();

  console.log("[Notifications] Planification des 12 rappels toutes les 2 heures...");

  // Schedule 12 reminders staggered by 2 hours each
  for (let i = 0; i < SPIRITUAL_REMINDERS.length; i++) {
    const hoursDelay = (i + 1) * 2;
    const message = SPIRITUAL_REMINDERS[i];

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Un instant Jadis",
        body: message,
        sound: true,
      },
      trigger: {
        seconds: hoursDelay * 3600, // staggered in seconds
        repeats: true, // triggers every cycle
      } as any,
    });
  }
}

/**
 * Schedule daily alerts for each of the 5 prayer times.
 * @param prayerTimes Array of prayers with hour/minute info or formats.
 */
export async function schedulePrayerNotifications(
  prayerTimes: { key: string; name: string; formatted: string }[]
): Promise<void> {
  if (Platform.OS === "web" || !prayerTimes || prayerTimes.length === 0) return;

  console.log("[Notifications] Planification des rappels de prières...");

  for (const prayer of prayerTimes) {
    // Exclude Sunrise (Chourouq) as it's not a prayer time
    if (prayer.key === "sunrise") continue;

    const [hourStr, minStr] = prayer.formatted.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minStr, 10);

    if (isNaN(hour) || isNaN(minute)) continue;

    // Schedule a daily recurring alert for this prayer
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `L'heure de ${prayer.name}`,
        body: `C'est le moment d'accomplir la prière du ${prayer.name}. Garde ton équilibre.`,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      } as any,
    });
  }
}
