import React from "react";
import { View, Text } from "react-native";
import { useTokens } from "../design/useTokens";
import NeoCard from "../NeoCard";
import NeoButton from "../NeoButton";
import JadeIcon from "../JadeIcon";
import PressableScale from "../PressableScale";
import { Challenge, DOMAIN_LABELS } from "../../store/communityStore";

interface ChallengeCardProps {
  challenge: Challenge;
  progress: number;
  isCompleted: boolean;
  onComplete: () => void;
  onPress?: () => void;
}

function themeIcon(theme: Challenge["theme"]) {
  switch (theme) {
    case "priere":
      return "prayer";
    case "dhikr":
      return "bookOpen";
    case "caractere":
      return "heart";
    case "relations":
      return "hands";
    case "sante":
      return "sun";
    case "intention":
      return "star";
    default:
      return "flame";
  }
}

export default function ChallengeCard({
  challenge,
  progress,
  isCompleted,
  onComplete,
  onPress,
}: ChallengeCardProps) {
  const Tokens = useTokens();
  const clampedProgress = Math.min(Math.max(progress, 0), challenge.targetCount);
  const percentage = Math.round((clampedProgress / challenge.targetCount) * 100);

  return (
    <PressableScale onPress={onPress} disabled={!onPress} scale={0.98}>
      <NeoCard variant="filled" shadow="jade" shadowSize="lg">
        <View style={{ gap: Tokens.spacing[4] }}>
          <View style={{ flexDirection: "row", alignItems: "flex-start", gap: Tokens.spacing[3] }}>
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: Tokens.radii.lg,
                backgroundColor: "rgba(255,255,255,0.15)",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: "rgba(255,255,255,0.25)",
              }}
            >
              <JadeIcon variant={themeIcon(challenge.theme)} size={26} color={Tokens.colors.neo.greenPale} />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 11,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: Tokens.colors.neo.gold,
                }}
              >
                Défi de la semaine · {DOMAIN_LABELS[challenge.theme]}
              </Text>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 24,
                  color: Tokens.colors.white,
                  marginTop: 2,
                  lineHeight: 28,
                }}
              >
                {challenge.title}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.8)",
                  marginTop: Tokens.spacing[1],
                  lineHeight: 20,
                }}
              >
                {challenge.description}
              </Text>
            </View>
          </View>

          <View style={{ gap: Tokens.spacing[2] }}>
            <View
              style={{
                height: 12,
                borderRadius: Tokens.radii.full,
                backgroundColor: "rgba(255,255,255,0.12)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.15)",
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  height: "100%",
                  width: `${percentage}%`,
                  backgroundColor: Tokens.colors.neo.gold,
                }}
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 12,
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                {clampedProgress}/{challenge.targetCount} {challenge.unit}
              </Text>
              <Text
                style={{
                  fontFamily: "InterBold",
                  fontSize: 12,
                  color: Tokens.colors.neo.gold,
                }}
              >
                {percentage}%
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: Tokens.spacing[2],
                paddingHorizontal: Tokens.spacing[3],
                paddingVertical: Tokens.spacing[2],
                borderRadius: Tokens.radii.full,
                backgroundColor: "rgba(255,255,255,0.1)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.15)",
              }}
            >
              <JadeIcon variant="star" size={14} color={Tokens.colors.neo.gold} />
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 12,
                  color: Tokens.colors.white,
                }}
              >
                Récompense · {challenge.reward}
              </Text>
            </View>

            <NeoButton
              title={isCompleted ? "Terminé" : "Relever"}
              variant="gold"
              size="md"
              onPress={onComplete}
              disabled={isCompleted}
              icon={
                isCompleted ? (
                  <JadeIcon variant="checkCircle" size={16} color={Tokens.colors.neo.primary} />
                ) : (
                  <JadeIcon variant="flame" size={16} color={Tokens.colors.neo.primary} />
                )
              }
            />
          </View>
        </View>
      </NeoCard>
    </PressableScale>
  );
}
