import React from "react";
import { View, ScrollView, Text, Pressable, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "../../../components/design/useTokens";
import FallingJadeBackground from "../../../components/FallingJadeBackground";
import JadeIcon from "../../../components/JadeIcon";
import ScoreRing from "../../../components/reflet/ScoreRing";
import {
  useRefletStore,
  DOMAIN_LABELS,
  DOMAINS,
  type RefletDomain,
} from "../../../store/refletStore";

function computeGlobalScore(scores: Record<RefletDomain, number>) {
  const avg = Object.values(scores).reduce((a, b) => a + b, 0) / DOMAINS.length;
  return Math.round((avg / 9) * 100);
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export default function WeeklyRecapScreen() {
  const Tokens = useTokens();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const profileHistory = useRefletStore((s) => s.profileHistory);
  const history = React.useMemo(
    () =>
      profileHistory
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-14),
    [profileHistory]
  );

  const currentWeek = history.slice(-7);
  const previousWeek = history.slice(-14, -7);

  const currentAvg = average(currentWeek.map((h) => computeGlobalScore(h.profile.scores)));
  const previousAvg = previousWeek.length
    ? average(previousWeek.map((h) => computeGlobalScore(h.profile.scores)))
    : currentAvg;
  const diff = Math.round((currentAvg - previousAvg) * 10) / 10;

  let bestDomain: RefletDomain | null = null;
  let bestProgress = -Infinity;
  let weakestDomain: RefletDomain | null = null;
  let weakestScore = Infinity;

  DOMAINS.forEach((domain) => {
    const current = average(currentWeek.map((h) => h.profile.scores[domain]));
    const previous = previousWeek.length
      ? average(previousWeek.map((h) => h.profile.scores[domain]))
      : current;
    const progress = current - previous;

    if (progress > bestProgress) {
      bestProgress = progress;
      bestDomain = domain;
    }
    if (current < weakestScore) {
      weakestScore = current;
      weakestDomain = domain;
    }
  });

  const isPositive = diff >= 0;
  const bestDomainLabel = bestDomain
    ? (DOMAIN_LABELS as Record<string, string>)[bestDomain]
    : null;
  const phrase = bestDomainLabel
    ? `Ta constance dans ${bestDomainLabel.toLowerCase()} porte ses fruits. C’est le domaine qui a le plus progressé cette semaine.`
    : "Chaque petit pas compte. Cette semaine est une nouvelle occasion de te rapprocher de ton meilleur moi.";

  return (
    <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 24, paddingBottom: 120, gap: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => ({
                width: 40,
                height: 40,
                borderRadius: 14,
                backgroundColor: "rgba(255,255,255,0.7)",
                alignItems: "center",
                justifyContent: "center",
                opacity: pressed ? 0.8 : 1,
                borderWidth: 1,
                borderColor: "rgba(1,45,29,0.10)",
              })}
            >
              <JadeIcon variant="arrow" size={18} color={Tokens.colors.neo.primary} />
            </Pressable>
            <View>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 10,
                  letterSpacing: 1.2,
                  color: Tokens.colors.gold[600],
                  textTransform: "uppercase",
                }}
              >
                Récap hebdomadaire
              </Text>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: width < 360 ? 26 : 30,
                  color: Tokens.colors.neo.primary,
                }}
              >
                Ma semaine
              </Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: Tokens.colors.neo.primary,
              borderRadius: Tokens.radii["2xl"],
              padding: 24,
              borderWidth: 1,
              borderColor: "rgba(247,244,236,0.12)",
              alignItems: "center",
              gap: 16,
              ...Tokens.shadows.lg,
            }}
          >
            <ScoreRing score={Math.round(currentAvg)} size={120} strokeWidth={12} />
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 11,
                  letterSpacing: 1,
                  color: Tokens.colors.gold[400],
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Score moyen
              </Text>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 42,
                  color: "#FFFFFF",
                  lineHeight: 46,
                }}
              >
                {Math.round(currentAvg)}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 9999,
                backgroundColor: isPositive
                  ? "rgba(136,216,176,0.25)"
                  : "rgba(242,197,202,0.35)",
              }}
            >
              <JadeIcon
                variant="arrow"
                size={14}
                color={isPositive ? Tokens.colors.neo.greenPale : Tokens.colors.rose[200]}
              />
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 13,
                  color: isPositive ? Tokens.colors.neo.greenPale : Tokens.colors.rose[200],
                }}
              >
                {isPositive ? "+" : ""}
                {diff.toFixed(1)} vs semaine dernière
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: width < 360 ? "column" : "row", gap: 12 }}>
            {bestDomain && (
              <View
                style={{
                  flex: 1,
                  backgroundColor: "rgba(136,216,176,0.25)",
                  borderRadius: Tokens.radii.xl,
                  padding: 18,
                  borderWidth: 1,
                  borderColor: "rgba(1,45,29,0.08)",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <JadeIcon variant="arrow" size={16} color={Tokens.colors.neo.primary} />
                  <Text
                    style={{
                      fontFamily: "InterSemiBold",
                      fontSize: 10,
                      letterSpacing: 0.8,
                      color: Tokens.colors.neo.primary,
                      textTransform: "uppercase",
                    }}
                  >
                    Domaine progressé
                  </Text>
                </View>
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 16,
                    color: Tokens.colors.neo.primary,
                  }}
                >
                  {DOMAIN_LABELS[bestDomain]}
                </Text>
              </View>
            )}
            {weakestDomain && (
              <View
                style={{
                  flex: 1,
                  backgroundColor: "rgba(242,197,202,0.35)",
                  borderRadius: Tokens.radii.xl,
                  padding: 18,
                  borderWidth: 1,
                  borderColor: "rgba(155,35,53,0.12)",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <JadeIcon variant="reflet" size={16} color={Tokens.colors.rose[700]} />
                  <Text
                    style={{
                      fontFamily: "InterSemiBold",
                      fontSize: 10,
                      letterSpacing: 0.8,
                      color: Tokens.colors.rose[700],
                      textTransform: "uppercase",
                    }}
                  >
                    Domaine à surveiller
                  </Text>
                </View>
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 16,
                    color: Tokens.colors.rose[700],
                  }}
                >
                  {DOMAIN_LABELS[weakestDomain]}
                </Text>
              </View>
            )}
          </View>

          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.6)",
              borderRadius: Tokens.radii.xl,
              padding: 20,
              borderWidth: 1,
              borderColor: "rgba(1,45,29,0.08)",
            }}
          >
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 18,
                color: Tokens.colors.neo.primary,
                fontStyle: "italic",
                lineHeight: 26,
              }}
            >
              {phrase}
            </Text>
          </View>

          {currentWeek.length > 0 && (
            <View style={{ gap: 12 }}>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 11,
                  letterSpacing: 1,
                  color: Tokens.colors.neo.outline,
                  textTransform: "uppercase",
                }}
              >
                Cette semaine en chiffres
              </Text>
              {currentWeek.map((entry) => (
                <View
                  key={entry.date}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "rgba(255,255,255,0.5)",
                    padding: 14,
                    borderRadius: Tokens.radii.lg,
                    borderWidth: 1,
                    borderColor: "rgba(1,45,29,0.06)",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "InterMedium",
                      fontSize: 13,
                      color: Tokens.colors.neo.primary,
                    }}
                  >
                    {new Date(entry.date).toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "numeric",
                      month: "short",
                    })}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "InterSemiBold",
                      fontSize: 14,
                      color: Tokens.colors.neo.primary,
                    }}
                  >
                    {computeGlobalScore(entry.profile.scores)} / 100
                  </Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
