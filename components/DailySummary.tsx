import React from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { useTokens } from "./design/useTokens";
import { usePrayerStore } from "../store/prayerStore";
import { useHabitStore } from "../store/habitStore";
import { useIntentionStore } from "../store/intentionStore";
import { useRefletStore } from "../store/refletStore";
import JadeIcon from "./JadeIcon";

export default function DailySummary() {
  const Tokens = useTokens();
  const { width } = useWindowDimensions();
  const { completed } = usePrayerStore();
  const { habits } = useHabitStore();
  const { selectedIntention } = useIntentionStore();
  const { getDailyScore, hasCompletedOnboarding } = useRefletStore();

  const dailyScore = hasCompletedOnboarding ? getDailyScore() : null;
  const prayerCount = completed.size;
  const totalTargets = habits.reduce((sum, h) => sum + h.targetPerDay, 0);
  const doneHabits = habits.reduce(
    (sum, h) => sum + Math.min(h.completedToday, h.targetPerDay),
    0
  );
  const habitProgress = totalTargets > 0 ? Math.round((doneHabits / totalTargets) * 100) : 0;

  const compact = width < 380;
  const shouldWrap = width < 400;

  const pills = [
    {
      icon: "prayer" as const,
      label: "Prières",
      value: `${prayerCount}/5`,
      color: Tokens.colors.neo.primary,
    },
    {
      icon: "leaf" as const,
      label: "Habitudes",
      value: `${habitProgress}%`,
      color: Tokens.colors.neo.primary,
    },
    {
      icon: selectedIntention ? ("checkCircle" as const) : ("star" as const),
      label: "Intention",
      value: selectedIntention ? "Fixée" : "Choisir",
      color: selectedIntention ? Tokens.colors.neo.primary : Tokens.colors.neo.secondary,
    },
    ...(dailyScore !== null
      ? [
          {
            icon: "reflet" as const,
            label: "Reflet",
            value: `${dailyScore}`,
            color: Tokens.colors.neo.primary,
          },
        ]
      : []),
  ];

  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: shouldWrap ? "wrap" : "nowrap",
        gap: 10,
      }}
    >
      {pills.map((pill, index) => (
        <SummaryPill
          key={index}
          icon={pill.icon}
          label={pill.label}
          value={pill.value}
          color={pill.color}
          compact={compact}
          shouldWrap={shouldWrap}
        />
      ))}
    </View>
  );
}

function SummaryPill({
  icon,
  label,
  value,
  color,
  compact,
  shouldWrap,
}: {
  icon: string;
  label: string;
  value: string;
  color: string;
  compact: boolean;
  shouldWrap: boolean;
}) {
  return (
    <View
      style={{
        flex: shouldWrap ? undefined : 1,
        width: shouldWrap ? "47%" : undefined,
        alignItems: "center",
        paddingVertical: compact ? 12 : 16,
        paddingHorizontal: compact ? 8 : 10,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.7)",
        borderWidth: 1.5,
        borderColor: "rgba(1,45,29,0.12)",
      }}
    >
      <JadeIcon variant={icon as any} size={compact ? 20 : 24} color={color} />
      <Text
        style={{
          fontFamily: "InterSemiBold",
          fontSize: compact ? 11 : 12,
          color: "#012d1d",
          marginTop: 6,
        }}
      >
        {value}
      </Text>
      <Text
        style={{
          fontFamily: "InterMedium",
          fontSize: compact ? 9 : 10,
          color: "#717973",
          marginTop: 2,
          textTransform: "uppercase",
          letterSpacing: 0.4,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
