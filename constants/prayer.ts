export const PRAYER_NAMES = {
  fajr: "Fajr",
  sunrise: "Lever du soleil",
  dhuhr: "Dhuhr",
  asr: "Asr",
  maghrib: "Maghrib",
  isha: "Isha",
} as const;

export type PrayerKey = keyof typeof PRAYER_NAMES;

export const PRAYER_ORDER: PrayerKey[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

// Minutes avant/after pour le "temps de prière"
export const PRAYER_WINDOW_MINUTES = 30;

export const CALCULATION_METHODS = [
  { id: "MWL", name: "Muslim World League", value: 3 },
  { id: "Egypt", name: "Egyptian General Authority", value: 5 },
  { id: "Karachi", name: "University of Islamic Sciences, Karachi", value: 1 },
  { id: "Moonsighting", name: "Moonsighting Committee", value: 15 },
  { id: "NorthAmerica", name: "Islamic Society of North America", value: 2 },
  { id: "France", name: "Union des Organisations Islamiques de France", value: 12 },
  { id: "Turkey", name: "Diyanet (Turquie)", value: 13 },
] as const;
