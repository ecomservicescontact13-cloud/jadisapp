import React from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { useTokens } from "../design/useTokens";
import {
  DOMAIN_LABELS,
  type RefletDomain,
  type ProfileHistoryEntry,
} from "../../store/refletStore";

interface ProfileHistorySectionProps {
  history: ProfileHistoryEntry[];
}

const DOMAINS_LIST: RefletDomain[] = [
  "priere",
  "dhikr",
  "caractere",
  "relations",
  "sante",
  "intention",
];

function computeScore(entry?: ProfileHistoryEntry) {
  if (!entry) return null;
  const avg = Object.values(entry.profile.scores).reduce((a, b) => a + b, 0) / DOMAINS_LIST.length;
  return Math.round((avg / 9) * 100);
}

function getHistoryMap(history: ProfileHistoryEntry[]) {
  return new Map(history.map((h) => [h.date, h]));
}

function lastDays(count: number): string[] {
  const days: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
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

export default function ProfileHistorySection({ history }: ProfileHistorySectionProps) {
  const ThemeTokens = useTokens();
  const { width } = useWindowDimensions();
  const historyMap = getHistoryMap(history);
  const days = lastDays(30);

  const gap = 6;
  const columns = 7;
  const containerWidth = width - 80;
  const cellSize = Math.max(28, (containerWidth - gap * (columns - 1)) / columns);

  if (history.length === 0) {
    return (
      <View
        style={{
          backgroundColor: ThemeTokens.surfaces.card,
          borderRadius: 28,
          padding: 20,
          marginBottom: 24,
          borderWidth: 1,
          borderColor: ThemeTokens.border.light,
        }}
      >
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 20,
            color: ThemeTokens.text.onDark,
            marginBottom: 6,
          }}
        >
          Évolution de ton reflet
        </Text>
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: ThemeTokens.colors.glass.borderDark,
            lineHeight: 19,
          }}
        >
          Reviens chaque jour pour voir ton profil évoluer au fil du temps.
        </Text>
      </View>
    );
  }

  const latest = history[history.length - 1].profile;
  const previous = history.length > 1 ? history[history.length - 2].profile : null;

  return (
    <View
      style={{
        backgroundColor: ThemeTokens.surfaces.card,
        borderRadius: 28,
        padding: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: ThemeTokens.border.light,
      }}
    >
      <Text
        style={{
          fontFamily: "MerriweatherSemiBold",
          fontSize: 22,
          color: ThemeTokens.text.onDark,
          marginBottom: 4,
        }}
      >
        Évolution de ton reflet
      </Text>
      <Text
        style={{
          fontFamily: "Inter",
          fontSize: 13,
          color: ThemeTokens.colors.glass.borderDark,
          lineHeight: 19,
          marginBottom: 18,
        }}
      >
        Les 30 derniers jours — plus la case est verte, plus le jour était équilibré.
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap, marginBottom: 16 }}>
        {days.map((date) => {
          const score = computeScore(historyMap.get(date));
          return (
            <View
              key={date}
              style={{
                width: cellSize,
                height: cellSize,
                borderRadius: 8,
                backgroundColor: score === null ? ThemeTokens.colors.glass.shimmerDark : scoreColor(score, ThemeTokens),
                borderWidth: 1,
                borderColor: ThemeTokens.colors.glass.shimmerDark,
              }}
            />
          );
        })}
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 14,
          marginBottom: 20,
        }}
      >
        <LegendItem color={ThemeTokens.colors.glass.shimmer} label="Faible" />
        <LegendItem color={ThemeTokens.colors.jade[100]} label="Moyen" />
        <LegendItem color={ThemeTokens.colors.jade[300]} label="Bon" />
        <LegendItem color={ThemeTokens.colors.jade[500]} label="Excellent" />
      </View>

      <View style={{ marginTop: 4, gap: 10 }}>
        {DOMAINS_LIST.map((domain) => {
          const current = latest.scores[domain];
          const before = previous?.scores[domain] ?? current;
          const diff = Math.round((current - before) * 10) / 10;
          return (
            <View
              key={domain}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: ThemeTokens.surfaces.cardSoft,
                padding: 12,
                borderRadius: 14,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterMedium",
                  fontSize: 13,
                  color: ThemeTokens.text.onDark,
                }}
              >
                {DOMAIN_LABELS[domain]}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 13,
                    color: ThemeTokens.text.onDark,
                  }}
                >
                  {current} / 9
                </Text>
                {diff !== 0 && (
                  <Text
                    style={{
                      fontFamily: "InterSemiBold",
                      fontSize: 11,
                      color: diff > 0 ? ThemeTokens.colors.jade[400] : ThemeTokens.colors.rose[700],
                    }}
                  >
                    {diff > 0 ? "+" : ""}
                    {diff}
                  </Text>
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function scoreColor(score: number, ThemeTokens: ReturnType<typeof useTokens>) {
  // Continuous green scale: the higher the score, the deeper the jade.
  if (score < 20) return ThemeTokens.colors.glass.shimmer;
  if (score < 35) return ThemeTokens.colors.jade[100];
  if (score < 50) return ThemeTokens.colors.jade[200];
  if (score < 65) return ThemeTokens.colors.jade[300];
  if (score < 80) return ThemeTokens.colors.jade[400];
  return ThemeTokens.colors.jade[500];
}

function LegendItem({ color, label }: { color: string; label: string }) {
  const ThemeTokens = useTokens();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
      <View
        style={{
          width: 10,
          height: 10,
          borderRadius: 3,
          backgroundColor: color,
        }}
      />
      <Text
        style={{
          fontFamily: "InterMedium",
          fontSize: 10,
          color: ThemeTokens.colors.glass.borderDark,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
