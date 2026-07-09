import React from "react";
import { View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useThemeStore } from "../../store/themeStore";
import { useTokens } from "../design/useTokens";

export default function MiftahTreasureBackground({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const drift = useSharedValue(0);
  const isDark = useThemeStore((s) => s.isDark);
  const Tokens = useTokens();

  React.useEffect(() => {
    drift.value = withRepeat(
      withTiming(1, { duration: 20000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const haloStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift.value - 0.5) * 30 },
      { translateY: (drift.value - 0.5) * 20 },
    ],
  }));

  const gradientColors: [string, string, string, string] = isDark 
    ? ["#040E1B", "#091629", "#020810", "#0AFD8C1A"] // Last is very soft neon green hint
    : ["#FCF2ED", "#F9EFEA", "#E1D8D3", "#B7F0DB"];

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.3, 0.6, 1]}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      {/* Soft halos */}
      <Animated.View
        style={[
          {
            position: "absolute",
            top: height * 0.1,
            right: -width * 0.3,
            width: width * 0.9,
            height: width * 0.9,
            borderRadius: (width * 0.9) / 2,
            backgroundColor: isDark ? Tokens.colors.gold[500] : "#FFB7D5",
            opacity: isDark ? 0.04 : 0.12,
          },
          haloStyle,
        ]}
      />
      <Animated.View
        style={[
          {
            position: "absolute",
            top: height * 0.45,
            left: -width * 0.25,
            width: width * 0.7,
            height: width * 0.7,
            borderRadius: (width * 0.7) / 2,
            backgroundColor: "#88D8B0",
            opacity: isDark ? 0.04 : 0.12,
          },
          haloStyle,
        ]}
      />

      {children}
    </View>
  );
}
