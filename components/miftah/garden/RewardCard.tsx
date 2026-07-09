import React from "react";
import { View, Text } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { useTokens } from "../../design/useTokens";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import NeoCard from "../../NeoCard";
import JadeIcon from "../../JadeIcon";
import { type GardenReward } from "./gardenRewards";

interface RewardCardProps {
  reward: GardenReward;
  unlocked: boolean;
}

export default function RewardCard({ reward, unlocked }: RewardCardProps) {
  const tokens = useTokens();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(unlocked ? 1 : 0.95);

  React.useEffect(() => {
    if (reducedMotion) return;
    scale.value = withSpring(unlocked ? 1 : 0.95, { stiffness: 260, damping: 20 });
  }, [unlocked, reducedMotion, scale]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: unlocked ? 1 : 0.55,
  }));

  return (
    <Animated.View style={[{ flex: 1, minWidth: 140 }, animStyle]}>
      <NeoCard
        variant={unlocked ? "gold" : "soft"}
        shadow={unlocked ? "gold" : "none"}
        shadowSize="sm"
        contentStyle={{ padding: tokens.spacing[3], alignItems: "center" }}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: tokens.radii.full,
            backgroundColor: unlocked ? tokens.colors.gold[100] : tokens.colors.ink[100],
            alignItems: "center",
            justifyContent: "center",
            marginBottom: tokens.spacing[2],
          }}
        >
          <JadeIcon
            variant={reward.icon}
            size={24}
            color={unlocked ? tokens.colors.gold[600] : tokens.text.muted}
          />
        </View>
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 12,
            color: unlocked ? tokens.colors.gold[700] : tokens.text.muted,
            textAlign: "center",
            marginBottom: 2,
          }}
        >
          {reward.label}
        </Text>
        <Text
          style={{
            fontFamily: "InterRegular",
            fontSize: 11,
            color: tokens.text.muted,
            textAlign: "center",
            lineHeight: 16,
          }}
        >
          {reward.description}
        </Text>
        {!unlocked && (
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 10,
              color: tokens.text.muted,
              marginTop: tokens.spacing[2],
            }}
          >
            {reward.progressThreshold}%
          </Text>
        )}
      </NeoCard>
    </Animated.View>
  );
}
