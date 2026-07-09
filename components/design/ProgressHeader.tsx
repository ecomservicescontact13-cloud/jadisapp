import React from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { useTokens } from "./useTokens";
import NeoCard from "../NeoCard";
import JadeMascot from "../JadeMascot";
import JadeIcon from "../JadeIcon";

export interface ProgressHeaderProps {
  name: string;
  grade: string;
  sinceDate: string;
  streak: number;
  intentionsCount: number;
  refletScore: number | null;
}

export default function ProgressHeader({
  name,
  grade,
  sinceDate,
  streak,
  intentionsCount,
  refletScore,
}: ProgressHeaderProps) {
  const Tokens = useTokens();
  const { width } = useWindowDimensions();
  const compact = width < 360;

  const stats = [
    {
      icon: "flame" as const,
      label: "Jours de suite",
      value: `${streak}`,
    },
    {
      icon: "star" as const,
      label: "Intentions",
      value: `${intentionsCount}`,
    },
    {
      icon: "reflet" as const,
      label: "Reflet moyen",
      value: refletScore !== null ? `${refletScore}` : "—",
    },
  ];

  return (
    <NeoCard variant="filled" shadow="jade" shadowSize="lg">
      <View style={{ alignItems: "center" }}>
        <View
          style={{
            width: compact ? 84 : 104,
            height: compact ? 84 : 104,
            borderRadius: (compact ? 84 : 104) / 2,
            borderWidth: 3,
            borderColor: Tokens.colors.neo.greenPale,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: Tokens.spacing[4],
            backgroundColor: "rgba(255,255,255,0.18)",
          }}
        >
          <JadeMascot size={compact ? 64 : 80} interactive={false} animate={false} />
        </View>

        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: compact ? 26 : 30,
            color: Tokens.colors.white,
            textAlign: "center",
          }}
        >
          {name}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: Tokens.spacing[2],
            marginTop: Tokens.spacing[1],
          }}
        >
          <JadeIcon variant="star" size={14} color={Tokens.colors.neo.gold} />
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 12,
              letterSpacing: 0.8,
              color: Tokens.colors.neo.gold,
              textTransform: "uppercase",
            }}
          >
            {grade}
          </Text>
        </View>

        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: "rgba(255,255,255,0.75)",
            marginTop: Tokens.spacing[2],
            textAlign: "center",
          }}
        >
          {sinceDate}
        </Text>

        <View
          style={{
            flexDirection: "row",
            width: "100%",
            marginTop: Tokens.spacing[6],
            gap: Tokens.spacing[3],
          }}
        >
          {stats.map((stat, index) => (
            <View
              key={index}
              style={{
                flex: 1,
                alignItems: "center",
                paddingVertical: Tokens.spacing[3],
                paddingHorizontal: Tokens.spacing[2],
                borderRadius: Tokens.radii.lg,
                backgroundColor: "rgba(255,255,255,0.12)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.15)",
              }}
            >
              <JadeIcon variant={stat.icon} size={20} color={Tokens.colors.neo.greenPale} />
              <Text
                style={{
                  fontFamily: "InterBold",
                  fontSize: 16,
                  color: Tokens.colors.white,
                  marginTop: Tokens.spacing[2],
                }}
              >
                {stat.value}
              </Text>
              <Text
                style={{
                  fontFamily: "InterMedium",
                  fontSize: 12,
                  color: "rgba(255,255,255,0.7)",
                  marginTop: 2,
                  textTransform: "uppercase",
                  letterSpacing: 0.4,
                  textAlign: "center",
                }}
              >
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </NeoCard>
  );
}
