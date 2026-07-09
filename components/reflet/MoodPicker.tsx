import React from "react";
import { View, Text, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import JadeIcon from "../JadeIcon";
import { useRefletStore } from "../../store/refletStore";

export default function MoodPicker() {
  const Tokens = useTokens();
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const { mood, setMood } = useRefletStore();

  const MOODS = [
    {
      key: "sad",
      label: "Triste",
      icon: "sad" as const,
      color: Tokens.colors.ink[400],
      activeBg: Tokens.colors.ink[100],
    },
    {
      key: "neutral",
      label: "Serein",
      icon: "peace" as const,
      color: Tokens.colors.jade[500],
      activeBg: Tokens.colors.jade[100],
    },
    {
      key: "joyful",
      label: "Épanoui",
      icon: "joyful" as const,
      color: Tokens.colors.gold[500],
      activeBg: Tokens.colors.gold[100],
    },
  ];

  return (
    <View>
      <Text
        style={{
          fontFamily: "InterBold",
          fontSize: 11,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          color: ThemeTokens.colors.neo.rose,
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        Comment vous sentez-vous ?
      </Text>
      <View style={{ flexDirection: "row", gap: 10 }}>
        {MOODS.map((item) => (
          <MoodButton
            key={item.key}
            item={item}
            selected={mood === item.key}
            onPress={() => setMood(item.key)}
            reducedMotion={reducedMotion}
          />
        ))}
      </View>
    </View>
  );
}

function MoodButton({
  item,
  selected,
  onPress,
  reducedMotion,
}: {
  item: { key: string; label: string; icon: React.ComponentProps<typeof JadeIcon>["variant"]; color: string; activeBg: string };
  selected: boolean;
  onPress: () => void;
  reducedMotion: boolean;
}) {
  const Tokens = useTokens();
  const ThemeTokens = Tokens;
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => {
        if (!reducedMotion) scale.value = withSpring(0.95, { stiffness: 500, damping: 30 });
      }}
      onPressOut={() => {
        if (!reducedMotion) scale.value = withSpring(1, { stiffness: 500, damping: 30 });
      }}
      onPress={onPress}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[
          {
            alignItems: "center",
            gap: 10,
            paddingVertical: 16,
            paddingHorizontal: 6,
            borderRadius: Tokens.radii.lg,
            borderWidth: 2,
            borderColor: Tokens.colors.neo.primary,
            backgroundColor: selected ? item.activeBg : Tokens.colors.neo.surfaceCard,
            ...(selected
              ? item.key === "sad"
                ? Tokens.shadows.neoRose
                : item.key === "neutral"
                ? Tokens.shadows.neoJade
                : Tokens.shadows.neoGold
              : {}),
          },
          animatedStyle,
        ]}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: selected ? ThemeTokens.colors.white : ThemeTokens.colors.cream[100],
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1.5,
            borderColor: Tokens.colors.neo.primary,
          }}
        >
          <JadeIcon variant={item.icon} size={26} color={selected ? item.color : ThemeTokens.text.muted} />
        </View>
        <Text
          style={{
            fontFamily: "InterBold",
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            color: selected ? item.color : Tokens.colors.neo.primary,
          }}
        >
          {item.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
