import React from "react";
import { View, Text } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from "react-native-svg";
import { useTokens } from "../../design/useTokens";
import NeoCard from "../../NeoCard";
import PressableScale from "../../PressableScale";
import JadeIcon from "../../JadeIcon";
import {
  type GardenWorldId,
  WORLD_LABELS,
  WORLD_SUBTITLES,
} from "../../../store/gardenStore";

interface GardenWorldProps {
  worldId: GardenWorldId;
  progress: number;
  unlocked: boolean;
  selected: boolean;
  cost: number;
  keysBalance: number;
  onSelect: () => void;
  onEnter: () => void;
  onUnlock: () => void;
}

function DesertIllustration({ size }: { size: number }) {
  const tokens = useTokens();
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Defs>
        <LinearGradient id="desertSky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={tokens.colors.cream[100]} />
          <Stop offset="100%" stopColor={tokens.colors.gold[200]} />
        </LinearGradient>
        <LinearGradient id="dune" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={tokens.colors.gold[400]} />
          <Stop offset="100%" stopColor={tokens.colors.gold[600]} />
        </LinearGradient>
      </Defs>
      <Circle cx="60" cy="60" r="58" fill="url(#desertSky)" stroke={tokens.colors.gold[400]} strokeWidth={2} />
      <Path d="M10 90 Q30 70 60 85 T110 80 V110 H10 Z" fill="url(#dune)" fillOpacity={0.5} />
      <Path d="M0 110 Q40 90 80 105 T120 100 V120 H0 Z" fill="url(#dune)" fillOpacity={0.7} />
      <Circle cx="85" cy="35" r="12" fill={tokens.colors.gold[400]} fillOpacity={0.6} />
    </Svg>
  );
}

function OasisIllustration({ size }: { size: number }) {
  const tokens = useTokens();
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Defs>
        <LinearGradient id="oasisSky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={tokens.colors.jade[50]} />
          <Stop offset="100%" stopColor={tokens.colors.jade[100]} />
        </LinearGradient>
        <LinearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={tokens.colors.jade[300]} />
          <Stop offset="100%" stopColor={tokens.colors.jade[500]} />
        </LinearGradient>
      </Defs>
      <Circle cx="60" cy="60" r="58" fill="url(#oasisSky)" stroke={tokens.colors.jade[300]} strokeWidth={2} />
      <Path d="M25 85 Q60 65 95 85 Q60 100 25 85 Z" fill="url(#water)" fillOpacity={0.6} />
      <Path d="M30 85 V55 Q25 45 20 40 Q28 48 30 55" stroke={tokens.colors.jade[600]} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Path d="M30 55 Q20 48 15 50 Q22 52 30 55" fill={tokens.colors.jade[500]} fillOpacity={0.4} />
      <Path d="M30 55 Q40 48 45 52 Q38 53 30 55" fill={tokens.colors.jade[500]} fillOpacity={0.4} />
      <Path d="M90 85 V50 Q95 40 100 35 Q92 45 90 50" stroke={tokens.colors.jade[600]} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Path d="M90 50 Q80 42 75 47 Q82 48 90 50" fill={tokens.colors.jade[500]} fillOpacity={0.4} />
      <Path d="M90 50 Q100 42 105 47 Q98 48 90 50" fill={tokens.colors.jade[500]} fillOpacity={0.4} />
    </Svg>
  );
}

function GardenIllustration({ size }: { size: number }) {
  const tokens = useTokens();
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Defs>
        <LinearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={tokens.colors.cream[50]} />
          <Stop offset="100%" stopColor={tokens.colors.rose[100]} />
        </LinearGradient>
      </Defs>
      <Circle cx="60" cy="60" r="58" fill="url(#gardenSky)" stroke={tokens.colors.rose[200]} strokeWidth={2} />
      <Path d="M10 100 Q30 85 50 95 T90 90 T120 100 V120 H10 Z" fill={tokens.colors.jade[300]} fillOpacity={0.5} />
      <Path d="M30 95 V70" stroke={tokens.colors.jade[600]} strokeWidth={2} strokeLinecap="round" />
      <Circle cx="30" cy="65" r="8" fill={tokens.colors.rose[500]} fillOpacity={0.5} />
      <Circle cx="22" cy="72" r="5" fill={tokens.colors.rose[500]} fillOpacity={0.35} />
      <Circle cx="38" cy="72" r="5" fill={tokens.colors.rose[500]} fillOpacity={0.35} />
      <Path d="M70 95 V60" stroke={tokens.colors.jade[600]} strokeWidth={2} strokeLinecap="round" />
      <Circle cx="70" cy="55" r="10" fill={tokens.colors.gold[400]} fillOpacity={0.5} />
      <Circle cx="60" cy="64" r="6" fill={tokens.colors.gold[400]} fillOpacity={0.35} />
      <Circle cx="80" cy="64" r="6" fill={tokens.colors.gold[400]} fillOpacity={0.35} />
    </Svg>
  );
}

function WorldIllustration({ worldId, size }: { worldId: GardenWorldId; size: number }) {
  switch (worldId) {
    case "desert":
      return <DesertIllustration size={size} />;
    case "oasis":
      return <OasisIllustration size={size} />;
    case "garden":
      return <GardenIllustration size={size} />;
  }
}

function ProgressBar({ progress }: { progress: number }) {
  const tokens = useTokens();
  const clamped = Math.min(100, Math.max(0, progress));
  return (
    <View style={{ width: "100%", marginTop: tokens.spacing[3] }}>
      <View
        style={{
          height: 8,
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
      <Text
        style={{
          fontFamily: "InterSemiBold",
          fontSize: 11,
          color: tokens.text.muted,
          marginTop: 4,
          textAlign: "right",
        }}
      >
        {Math.round(clamped)}%
      </Text>
    </View>
  );
}

export default function GardenWorld({
  worldId,
  progress,
  unlocked,
  selected,
  cost,
  keysBalance,
  onSelect,
  onEnter,
  onUnlock,
}: GardenWorldProps) {
  const tokens = useTokens();
  const canUnlock = keysBalance >= cost;

  return (
    <NeoCard
      variant={selected ? "gold" : unlocked ? "green" : "soft"}
      shadow={selected ? "gold" : "jade"}
      shadowSize="sm"
      style={{
        opacity: unlocked ? 1 : 0.85,
        borderColor: selected ? tokens.colors.gold[600] : undefined,
      }}
      contentStyle={{ padding: tokens.spacing[4] }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: tokens.spacing[4] }}>
        <WorldIllustration worldId={worldId} size={88} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: tokens.spacing[2], marginBottom: 2 }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                letterSpacing: 1,
                color: tokens.colors.gold[600],
                textTransform: "uppercase",
              }}
            >
              {WORLD_LABELS[worldId]}
            </Text>
            {!unlocked && <JadeIcon variant="lock" size={14} color={tokens.text.muted} />}
          </View>
          <Text
            style={{
              fontFamily: "InterMedium",
              fontSize: 13,
              color: tokens.text.secondary,
              marginBottom: tokens.spacing[1],
            }}
          >
            {WORLD_SUBTITLES[worldId]}
          </Text>
          <ProgressBar progress={progress} />
        </View>
      </View>

      <View style={{ marginTop: tokens.spacing[4] }}>
        {!unlocked ? (
          <PressableScale onPress={onUnlock} disabled={!canUnlock} scale={0.97}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: tokens.spacing[2],
                backgroundColor: canUnlock ? tokens.colors.gold[400] : tokens.colors.ink[100],
                paddingVertical: tokens.spacing[3],
                borderRadius: tokens.radii.lg,
                borderWidth: 1.5,
                borderColor: canUnlock ? tokens.colors.gold[600] : tokens.colors.ink[200],
              }}
            >
              <JadeIcon variant="key" size={16} color={canUnlock ? tokens.colors.gold[800] : tokens.text.muted} />
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 13,
                  color: canUnlock ? tokens.colors.gold[900] : tokens.text.muted,
                }}
              >
                Débloquer ({cost} clés)
              </Text>
            </View>
          </PressableScale>
        ) : selected ? (
          <PressableScale onPress={onEnter} scale={0.97}>
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: tokens.colors.neo.primary,
                paddingVertical: tokens.spacing[3],
                borderRadius: tokens.radii.lg,
                borderWidth: 1.5,
                borderColor: tokens.colors.neo.primary,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 13,
                  color: tokens.text.inverse,
                }}
              >
                Entrer
              </Text>
            </View>
          </PressableScale>
        ) : (
          <PressableScale onPress={onSelect} scale={0.97}>
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: tokens.colors.glass.background,
                paddingVertical: tokens.spacing[3],
                borderRadius: tokens.radii.lg,
                borderWidth: 1.5,
                borderColor: tokens.colors.jade[300],
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 13,
                  color: tokens.text.jade,
                }}
              >
                Sélectionner
              </Text>
            </View>
          </PressableScale>
        )}
      </View>
    </NeoCard>
  );
}
