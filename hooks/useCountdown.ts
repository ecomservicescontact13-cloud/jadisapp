import { useState, useEffect, useCallback } from "react";

interface CountdownData {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  isPast: boolean;
  progress: number;
}

export function useCountdown(targetDate: Date | null): CountdownData {
  const [data, setData] = useState<CountdownData>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
    isPast: true,
    progress: 0,
  });

  const calculate = useCallback(() => {
    if (!targetDate) {
      setData({
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalSeconds: 0,
        isPast: true,
        progress: 0,
      });
      return;
    }

    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();
    const isPast = diff < 0;

    const absDiff = Math.abs(diff);
    const hours = Math.floor(absDiff / (1000 * 60 * 60));
    const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);
    const totalSeconds = Math.floor(absDiff / 1000);

    const dayProgress = Math.max(0, Math.min(1, 1 - totalSeconds / (24 * 60 * 60)));

    setData({
      hours,
      minutes,
      seconds,
      totalSeconds,
      isPast,
      progress: dayProgress,
    });
  }, [targetDate]);

  useEffect(() => {
    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [calculate]);

  return data;
}
