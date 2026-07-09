import React from "react";
import { View, Text, useWindowDimensions } from "react-native";

import { useTokens } from "../design/useTokens";
import JadeIcon from "../JadeIcon";
import NeoCard from "../NeoCard";
import {
  useRefletStore,
  DOMAIN_LABELS,
  DOMAINS,
  type RefletDomain,
  type ProfileHistoryEntry,
} from "../../store/refletStore";

function computeGlobalScore(profile: ProfileHistoryEntry["profile"]) {
  const avg = Object.values(profile.scores).reduce((a, b) => a + b, 0) / DOMAINS.length;
  return Math.round((avg / 9) * 100);
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export default function WeeklyRecap() {
  const Tokens = useTokens();
  const { width } = useWindowDimensions();
  const ThemeTokens = useTokens();
  const profileHistory = useRefletStore((s) => s.profileHistory);
  const history = React.useMemo(
    () =>
      profileHistory
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-14),
    [profileHistory]
  );

  if (history.length < 2) {
    return (
      <NeoCard variant="soft" shadow="jade" shadowSize="sm">
        <View style={{ alignItems: "center", paddingVertical: 12 }}>
          <Text
            style={{
              fontFamily: "Inter",
              fontSize: 13,
              color: ThemeTokens.text.muted,
              textAlign: "center",
            }}
          >
            Continue à utiliser Jadis quelques jours pour voir ton récap hebdomadaire.
          </Text>
        </View>
      </NeoCard>
    );
  }

  const currentWeek = history.slice(-7);
  const previousWeek = history.slice(-14, -7);

  const currentAvg = average(currentWeek.map((h) => computeGlobalScore(h.profile)));
  const previousAvg = previousWeek.length
    ? average(previousWeek.map((h) => computeGlobalScore(h.profile)))
    : currentAvg;
  const diff = Math.round((currentAvg - previousAvg) * 10) / 10;

  const domainProgress: Record<RefletDomain, number> = {} as Record<RefletDomain, number>;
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
    domainProgress[domain] = progress;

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
  const bestDomainLabel = bestDomain ? (DOMAIN_LABELS[bestDomain] as string) : null;

  return (
    <NeoCard variant="soft" shadow="jade" shadowSize="sm">
      <View style={{ gap: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              backgroundColor: ThemeTokens.colors.neo.greenPale,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 2,
              borderColor: ThemeTokens.colors.neo.primary,
            }}
          >
            <JadeIcon variant="calendar" size={18} color={ThemeTokens.colors.neo.primary} />
          </View>
          <View>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 10,
                letterSpacing: 1.2,
                color: ThemeTokens.colors.gold[600],
                textTransform: "uppercase",
              }}
            >
              Récap hebdomadaire
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 22,
                color: ThemeTokens.text.onLight,
              }}
            >
              Cette semaine
            </Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: ThemeTokens.colors.glass.background,
            borderRadius: Tokens.radii.lg,
            padding: 16,
            borderWidth: 1,
            borderColor: ThemeTokens.border.subtle,
          }}
        >
          <View>
            <Text
              style={{
                fontFamily: "Inter",
                fontSize: 13,
                color: ThemeTokens.text.muted,
              }}
            >
              Score moyen
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 32,
                color: ThemeTokens.text.onLight,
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
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 9999,
              backgroundColor: isPositive
                ? `${ThemeTokens.colors.neo.greenLight}59`
                : `${ThemeTokens.colors.rose[200]}73`,
            }}
          >
            <JadeIcon
              variant={isPositive ? "arrow" : "arrow"}
              size={14}
              color={isPositive ? ThemeTokens.colors.neo.primary : ThemeTokens.colors.rose[700]}
            />
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 13,
                color: isPositive ? ThemeTokens.colors.neo.primary : ThemeTokens.colors.rose[700],
              }}
            >
              {isPositive ? "+" : ""}
              {diff.toFixed(1)} vs semaine dernière
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: width < 360 ? "column" : "row", gap: 10 }}>
          {bestDomain && (
            <View
              style={{
                flex: 1,
                backgroundColor: `${ThemeTokens.colors.neo.greenLight}40`,
                borderRadius: Tokens.radii.lg,
                padding: 14,
                borderWidth: 1,
                borderColor: ThemeTokens.border.subtle,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 10,
                  letterSpacing: 0.8,
                  color: ThemeTokens.text.onLight,
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                En progrès
              </Text>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 14,
                  color: ThemeTokens.text.onLight,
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
                backgroundColor: `${ThemeTokens.colors.rose[200]}59`,
                borderRadius: Tokens.radii.lg,
                padding: 14,
                borderWidth: 1,
                borderColor: ThemeTokens.border.rose,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 10,
                  letterSpacing: 0.8,
                  color: ThemeTokens.colors.rose[700],
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                À cultiver
              </Text>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 14,
                  color: ThemeTokens.colors.rose[700],
                }}
              >
                {DOMAIN_LABELS[weakestDomain]}
              </Text>
            </View>
          )}
        </View>

        <View
          style={{
            backgroundColor: ThemeTokens.colors.glass.background,
            borderRadius: Tokens.radii.lg,
            padding: 14,
            borderWidth: 1,
            borderColor: ThemeTokens.border.subtle,
          }}
        >
          <Text
            style={{
              fontFamily: "MerriweatherSemiBold",
              fontSize: 16,
              color: ThemeTokens.text.onLight,
              fontStyle: "italic",
              lineHeight: 22,
            }}
          >
            {bestDomainLabel
              ? `Ta constance dans ${bestDomainLabel.toLowerCase()} porte ses fruits. Continue sur cette lancée.`
              : "Chaque petit pas compte. Cette semaine est une nouvelle occasion de te rapprocher de ton meilleur moi."}
          </Text>
        </View>
      </View>
    </NeoCard>
  );
}
