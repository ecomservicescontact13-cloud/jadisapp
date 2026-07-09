import React from "react";
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import NeoCard from "../NeoCard";

import { useTokens } from "../design/useTokens";
import JadeIcon from "../JadeIcon";
import ScoreRing from "./ScoreRing";
import { useRefletStore, DOMAIN_LABELS, type RefletDomain } from "../../store/refletStore";
import { LESSONS, useMiftahStore } from "../../store/miftahStore";

const FOCUS_LESSON_MAP: Partial<Record<RefletDomain, string>> = {
  priere: "foi-racine",
  dhikr: "foi-racine",
  caractere: "personality",
  relations: "personality",
  sante: "foi-racine",
  intention: "foi-racine",
};

export default function DailyInsight() {
  const Tokens = useTokens();
  const router = useRouter();
  const ThemeTokens = useTokens();
  const { profile, getDailyScore, getTodayFocus, getTodayAdvice } = useRefletStore();
  const progress = useMiftahStore((s) => s.progress);

  if (!profile) return null;

  const score = getDailyScore();
  const focus = getTodayFocus();
  const advice = getTodayAdvice();

  if (!focus || !advice) return null;

  const recommendedLessonId = FOCUS_LESSON_MAP[focus];
  const lesson = recommendedLessonId ? LESSONS.find((l) => l.id === recommendedLessonId) : null;
  const lessonStatus = lesson
    ? progress[lesson.id]?.completedAt
      ? "completed"
      : progress[lesson.id]?.readAt
      ? "read"
      : "available"
    : null;

  return (
    <NeoCard variant="outlined" shadow="gold" contentStyle={{ padding: 20, gap: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 16,
              backgroundColor: ThemeTokens.colors.neo.surfaceCard,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1.5,
              borderColor: ThemeTokens.colors.neo.primary,
            }}
          >
            <JadeIcon variant="reflet" size={22} color={ThemeTokens.colors.neo.primary} />
          </View>
          <View>
            <Text
              style={{
                fontFamily: "InterBold",
                fontSize: 10,
                letterSpacing: 1.2,
                color: ThemeTokens.colors.neo.rose,
                textTransform: "uppercase",
              }}
            >
              Focus du jour
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 22,
                color: ThemeTokens.colors.neo.primary,
              }}
            >
              {DOMAIN_LABELS[focus]}
            </Text>
          </View>
        </View>
        <ScoreRing score={score} size={72} />
      </View>

      <View
        style={{
          backgroundColor: ThemeTokens.colors.neo.surfaceContainerLow,
          borderRadius: Tokens.radii.lg,
          padding: 16,
          borderWidth: 1.5,
          borderColor: ThemeTokens.colors.neo.primary,
        }}
      >
        <Text
          style={{
            fontFamily: "InterBold",
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            color: ThemeTokens.colors.neo.primary,
            marginBottom: 6,
          }}
        >
          Action pour aujourd'hui
        </Text>
        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 13,
            color: ThemeTokens.colors.neo.primary,
            lineHeight: 20,
          }}
        >
          {advice}
        </Text>
      </View>

      {lesson && lessonStatus !== "completed" && (
        <Pressable
          onPress={() => router.push(`/(tabs)/miftah/lesson/${lesson.id}` as any)}
          style={({ pressed }) => ({
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            padding: 16,
            borderRadius: Tokens.radii.lg,
            backgroundColor: ThemeTokens.colors.neo.pinkPale,
            borderWidth: 1.5,
            borderColor: ThemeTokens.colors.neo.secondary,
            shadowColor: ThemeTokens.colors.neo.secondary,
            shadowOffset: pressed ? { width: 1, height: 1 } : { width: 3, height: 3 },
            shadowOpacity: 1,
            shadowRadius: 0,
          })}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1 }}>
            <JadeIcon variant="bookOpen" size={22} color={ThemeTokens.colors.neo.secondary} />
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "InterBold",
                  fontSize: 10,
                  letterSpacing: 0.8,
                  color: ThemeTokens.colors.neo.secondary,
                  textTransform: "uppercase",
                }}
              >
                Leçon recommandée
              </Text>
              <Text
                style={{
                  fontFamily: "InterBold",
                  fontSize: 14,
                  color: ThemeTokens.colors.neo.primary,
                  marginTop: 2,
                }}
              >
                {lesson.title}
              </Text>
            </View>
          </View>
          <JadeIcon variant="arrow" size={18} color={ThemeTokens.colors.neo.secondary} />
        </Pressable>
      )}
    </NeoCard>
  );
}
