import { useState, useEffect, useCallback } from "react";
import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
} from "adhan";
import * as Location from "expo-location";
import { schedulePrayerNotifications } from "../services/notifications";

export interface PrayerTimeData {
  name: string;
  key: string;
  time: Date;
  formatted: string;
  isNext: boolean;
  isPassed: boolean;
}

export interface UsePrayerTimesReturn {
  prayerTimes: PrayerTimeData[];
  currentPrayer: string | null;
  nextPrayer: PrayerTimeData | null;
  fajrTime: Date | null;
  coordinates: Coordinates | null;
  locationError: string | null;
  isLoading: boolean;
  refresh: () => void;
}

const PARIS_COORDINATES = new Coordinates(48.8566, 2.3522);

function formatTime(date: Date): string {
  return date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function getPrayerList(times: PrayerTimes, now: Date): PrayerTimeData[] {
  const prayers = [
    { name: "Fajr", key: "fajr", time: times.fajr },
    { name: "Dhuhr", key: "dhuhr", time: times.dhuhr },
    { name: "Asr", key: "asr", time: times.asr },
    { name: "Maghrib", key: "maghrib", time: times.maghrib },
    { name: "Isha", key: "isha", time: times.isha },
  ];

  return prayers.map((p) => ({
    ...p,
    formatted: formatTime(p.time),
    isPassed: now > p.time,
    isNext: false,
  }));
}

export function usePrayerTimes(): UsePrayerTimesReturn {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [prayerData, setPrayerData] = useState<PrayerTimeData[]>([]);
  const [currentPrayer, setCurrentPrayer] = useState<string | null>(null);
  const [nextPrayer, setNextPrayer] = useState<PrayerTimeData | null>(null);
  const [fajrTime, setFajrTime] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const calculateTimes = useCallback(() => {
    const coords = coordinates || PARIS_COORDINATES;

    const now = new Date();
    const params = CalculationMethod.MoonsightingCommittee();
    params.madhab = Madhab.Shafi;

    const times = new PrayerTimes(coords, now, params);

    const list = getPrayerList(times, now);

    // Calcul du lendemain (utile si toutes les prières du jour sont passées)
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowTimes = new PrayerTimes(coords, tomorrow, params);

    let foundNext = false;
    let next: PrayerTimeData | null = null;
    for (let i = 0; i < list.length; i++) {
      if (!list[i].isPassed && !foundNext) {
        list[i].isNext = true;
        foundNext = true;
        next = list[i];
      }
    }

    if (!foundNext) {
      // Toutes les prières du jour sont passées : la prochaine est Fajr du lendemain
      const tomorrowFajr: PrayerTimeData = {
        name: "Fajr",
        key: "fajr",
        time: tomorrowTimes.fajr,
        formatted: formatTime(tomorrowTimes.fajr),
        isPassed: false,
        isNext: true,
      };
      next = tomorrowFajr;
    }
    setNextPrayer(next);

    let current: string | null = null;
    for (let i = list.length - 1; i >= 0; i--) {
      const prayerTime = list[i].time;
      const nextPrayerTime = i < list.length - 1 ? list[i + 1].time : null;

      if (now >= prayerTime) {
        if (!nextPrayerTime || now < nextPrayerTime) {
          current = list[i].key;
          break;
        }
      }
    }

    // Prochain Fajr à afficher : aujourd'hui s'il n'est pas passé, sinon demain
    const nextFajr = times.fajr > now ? times.fajr : tomorrowTimes.fajr;

    setCurrentPrayer(current);
    setFajrTime(nextFajr);
    setPrayerData(list);

    // Planification des rappels de prières quotidiennes
    schedulePrayerNotifications(
      list.map((p) => ({
        key: p.key,
        name: p.name,
        formatted: p.formatted,
      }))
    ).catch((err) => console.warn("[Notifications] Erreur scheduling prayer times:", err));
  }, [coordinates]);

  const getLocation = useCallback(async () => {
    setIsLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocationError(
          "Autorisez la localisation pour des horaires exacts (fallback Paris)"
        );
        setCoordinates(PARIS_COORDINATES);
        setIsLoading(false);
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setCoordinates(
        new Coordinates(
          position.coords.latitude,
          position.coords.longitude
        )
      );
      setLocationError(null);
    } catch (error) {
      setLocationError("Impossible de récupérer votre position (fallback Paris)");
      setCoordinates(PARIS_COORDINATES);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  useEffect(() => {
    calculateTimes();
  }, [calculateTimes]);

  useEffect(() => {
    const interval = setInterval(() => {
      calculateTimes();
    }, 60000);
    return () => clearInterval(interval);
  }, [calculateTimes]);

  return {
    prayerTimes: prayerData,
    currentPrayer,
    nextPrayer,
    fajrTime,
    coordinates,
    locationError,
    isLoading,
    refresh: () => {
      getLocation();
      calculateTimes();
    },
  };
}
