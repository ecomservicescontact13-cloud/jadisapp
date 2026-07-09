import React from "react";
import { View, Text } from "react-native";

import { useTokens } from "../design/useTokens";
import { type ProfileHistoryEntry } from "../../store/refletStore";

interface RefletHistoryStripProps {
  history: ProfileHistoryEntry[];
}

const DAYS = ["L", "M", "M", "J", "V", "S", "D"];

function last7Days(): string[] {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`
    );
  }
  return days;
}

function computeScore(entry?: ProfileHistoryEntry): number | null {
  if (!entry) return null;
  const avg = Object.values(entry.profile.scores).reduce((a, b) => a + b, 0) / 6;
  return Math.round((avg / 9) * 100);
}

function scoreColor(score: number | null, ThemeTokens: ReturnType<typeof useTokens>): string {
  if (score === null) return ThemeTokens.colors.cream[200];
  if (score < 35) return ThemeTokens.colors.neo.pinkPale;
  if (score < 55) return ThemeTokens.colors.neo.gold;
  if (score < 75) return ThemeTokens.colors.neo.greenLight;
  return ThemeTokens.colors.neo.greenPale;
}

export default function RefletHistoryStrip({
  history,
}: RefletHistoryStripProps) {
  const Tokens = useTokens();
  const ThemeTokens = useTokens();
  const historyMap = new Map(history.map((h) => [h.date, h]));
  const days = last7Days();
  const todayIndex = 6;

  const validScores = days
    .map((date) => computeScore(historyMap.get(date)))
    .filter((s): s is number => s !== null);
  const average = validScores.length
    ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length)
    : null;

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <Text
          style={{
            fontFamily: "InterBold",
            fontSize: 11,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: ThemeTokens.colors.neo.primary,
          }}
        >
          Derniers jours
        </Text>
        {average !== null && (
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 11,
              color: ThemeTokens.colors.neo.primary,
              backgroundColor: ThemeTokens.colors.neo.greenPale,
              paddingHorizontal: 8,
              paddingVertical: 3,
              borderRadius: 6,
              borderWidth: 1,
              borderColor: ThemeTokens.colors.neo.primary,
            }}
          >
            moyenne {average}
          </Text>
        )}
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", height: 72 }}>
        {days.map((date, index) => {
          const score = computeScore(historyMap.get(date));
          const height = score === null ? 8 : Math.max(14, (score / 100) * 48);
          const isToday = index === todayIndex;

          return (
            <View key={date} style={{ alignItems: "center", gap: 8, flex: 1 }}>
              <View
                style={{
                  width: isToday ? 14 : 10,
                  height,
                  borderRadius: 4,
                  backgroundColor: score === null ? ThemeTokens.colors.cream[200] : scoreColor(score, ThemeTokens),
                  borderWidth: 1.5,
                  borderColor: ThemeTokens.colors.neo.primary,
                  shadowColor: ThemeTokens.colors.neo.primary,
                  shadowOffset: isToday ? { width: 1.5, height: 1.5 } : { width: 0, height: 0 },
                  shadowOpacity: isToday ? 1 : 0,
                  shadowRadius: 0,
                }}
              />
              <Text
                style={{
                  fontFamily: isToday ? "InterBold" : "InterMedium",
                  fontSize: 10,
                  color: isToday ? ThemeTokens.colors.neo.primary : ThemeTokens.text.muted,
                }}
              >
                {DAYS[index]}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
