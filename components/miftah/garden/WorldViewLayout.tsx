import React from "react";
import { View, Text, ScrollView, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from "react-native-svg";
import { useTokens } from "../../design/useTokens";
import PressableScale from "../../PressableScale";
import JadeMascot from "../../JadeMascot";
import JadeIcon from "../../JadeIcon";
import NeoCard from "../../NeoCard";
import {
  type GardenWorldId,
  WORLD_LABELS,
  WORLD_SUBTITLES,
} from "../../../store/gardenStore";
import { GARDEN_REWARDS } from "./gardenRewards";
import RewardCard from "./RewardCard";

interface WorldViewLayoutProps {
  worldId: GardenWorldId;
  progress: number;
  unlockedRewards: string[];
  onBack: () => void;
  onProgress: (amount: number) => void;
  children?: React.ReactNode;
}

function WorldBackground({ worldId, width, height }: { worldId: GardenWorldId; width: number; height: number }) {
  const tokens = useTokens();

  const skies: Record<GardenWorldId, [string, string, string?]> = {
    desert: [tokens.colors.cream[50], tokens.colors.gold[100], tokens.colors.gold[200]],
    oasis: [tokens.colors.jade[50], tokens.colors.jade[100], tokens.colors.jade[200]],
    garden: [tokens.colors.cream[50], tokens.colors.rose[50], tokens.colors.rose[100]],
  };

  const [top, mid, bottom] = skies[worldId];

  return (
    <View style={{ position: "absolute", top: 0, left: 0, width, height }} pointerEvents="none">
      <Svg width={width} height={height} preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={`bg-${worldId}`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={top} />
            <Stop offset="50%" stopColor={mid} />
            <Stop offset="100%" stopColor={bottom ?? mid} />
          </LinearGradient>
        </Defs>
        <Path d={`M0 0 H${width} V${height} H0 Z`} fill={`url(#bg-${worldId})`} />
      </Svg>

      {worldId === "desert" && (
        <>
          <View style={{ position: "absolute", top: height * 0.12, right: width * 0.1 }}>
            <Svg width={Math.min(100, width * 0.24)} height={Math.min(100, width * 0.24)} viewBox="0 0 100 100">
              <Circle cx="50" cy="50" r={Math.min(50, width * 0.12)} fill={tokens.colors.gold[400]} fillOpacity={0.35} />
            </Svg>
          </View>
          <Svg
            width={width}
            height={height * 0.35}
            viewBox="0 0 400 150"
            preserveAspectRatio="none"
            style={{ position: "absolute", bottom: 0, left: 0 }}
          >
            <Path
              d="M0 150 L0 90 Q80 60 160 90 T320 80 T400 100 V150 Z"
              fill={tokens.colors.gold[400]}
              fillOpacity={0.35}
            />
          </Svg>
        </>
      )}

      {worldId === "oasis" && (
        <>
          <View
            style={{
              position: "absolute",
              bottom: height * 0.22,
              left: width * 0.15,
              right: width * 0.15,
              height: height * 0.12,
              borderRadius: height * 0.06,
              backgroundColor: tokens.colors.jade[300],
              opacity: 0.35,
            }}
          />
          <Svg
            width={width}
            height={height * 0.28}
            viewBox="0 0 400 120"
            preserveAspectRatio="none"
            style={{ position: "absolute", bottom: 0, left: 0 }}
          >
            <Path
              d="M0 120 L0 70 Q80 40 160 70 T320 60 T400 80 V120 Z"
              fill={tokens.colors.jade[500]}
              fillOpacity={0.25}
            />
          </Svg>
        </>
      )}

      {worldId === "garden" && (
        <>
          <Svg
            width={width}
            height={height * 0.4}
            viewBox="0 0 400 160"
            preserveAspectRatio="none"
            style={{ position: "absolute", bottom: 0, left: 0 }}
          >
            <Path
              d="M0 160 L0 80 Q80 50 160 80 T320 70 T400 90 V160 Z"
              fill={tokens.colors.jade[300]}
              fillOpacity={0.35}
            />
            <Path
              d="M0 160 L0 110 Q100 80 200 110 T400 100 V160 Z"
              fill={tokens.colors.rose[500]}
              fillOpacity={0.12}
            />
          </Svg>
        </>
      )}
    </View>
  );
}

function BackButton({ onPress }: { onPress: () => void }) {
  const tokens = useTokens();
  return (
    <PressableScale onPress={onPress} scale={0.92}>
      <NeoCard variant="filled" shadow="none" contentStyle={{ padding: tokens.spacing[3] }}>
        <JadeIcon variant="arrow" size={20} color={tokens.text.inverse} />
      </NeoCard>
    </PressableScale>
  );
}

function ProgressSection({ progress }: { progress: number }) {
  const tokens = useTokens();
  const clamped = Math.min(100, Math.max(0, progress));
  return (
    <NeoCard variant="soft" shadow="none" contentStyle={{ padding: tokens.spacing[3] }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: tokens.spacing[2] }}>
        <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: tokens.text.secondary }}>Progression</Text>
        <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: tokens.colors.gold[600] }}>{Math.round(clamped)}%</Text>
      </View>
      <View
        style={{
          height: 10,
          borderRadius: tokens.radii.full,
          backgroundColor: tokens.colors.ink[100],
          overflow: "hidden",
          borderWidth: 1,
          borderColor: tokens.colors.ink[200],
        }}
      >
        <View
          style={{
            width: `${clamped}%`,
            height: "100%",
            backgroundColor: tokens.colors.gold[500],
            borderRadius: tokens.radii.full,
          }}
        />
      </View>
    </NeoCard>
  );
}

export default function WorldViewLayout({
  worldId,
  progress,
  unlockedRewards,
  onBack,
  onProgress,
  children,
}: WorldViewLayoutProps) {
  const tokens = useTokens();
  const { width, height } = useWindowDimensions();
  const rewards = GARDEN_REWARDS[worldId];

  return (
    <View style={{ flex: 1 }}>
      <WorldBackground worldId={worldId} width={width} height={height} />

      <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: tokens.spacing[10] }}
          showsVerticalScrollIndicator={false}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: tokens.spacing[5],
              paddingTop: tokens.spacing[2],
            }}
          >
            <BackButton onPress={onBack} />
            <JadeMascot size={64} interactive animate />
          </View>

          <View style={{ paddingHorizontal: tokens.spacing[5], marginTop: tokens.spacing[4] }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                letterSpacing: 1.5,
                color: tokens.colors.gold[600],
                textTransform: "uppercase",
              }}
            >
              {WORLD_LABELS[worldId]}
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 32,
                color: tokens.text.primary,
                marginTop: tokens.spacing[1],
              }}
            >
              {WORLD_SUBTITLES[worldId]}
            </Text>
          </View>

          <View style={{ paddingHorizontal: tokens.spacing[5], marginTop: tokens.spacing[4] }}>
            <ProgressSection progress={progress} />
          </View>

          <View
            style={{
              height: height * 0.35,
              marginHorizontal: tokens.spacing[5],
              marginTop: tokens.spacing[6],
              borderRadius: tokens.radii["2xl"],
              overflow: "hidden",
              borderWidth: 1.5,
              borderColor: tokens.border.subtle,
              backgroundColor: tokens.colors.glass.background,
            }}
          >
            {children}
          </View>

          <View style={{ paddingHorizontal: tokens.spacing[5], marginTop: tokens.spacing[6] }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 13,
                color: tokens.text.secondary,
                marginBottom: tokens.spacing[3],
              }}
            >
              Récompenses
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: tokens.spacing[3] }}>
              {rewards.map((reward) => (
                <RewardCard
                  key={reward.id}
                  reward={reward}
                  unlocked={unlockedRewards.includes(reward.id) || progress >= reward.progressThreshold}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
