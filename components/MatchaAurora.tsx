import React from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useThemeStore } from "../store/themeStore";

const { width: W, height: H } = Dimensions.get("window");

export default function MatchaAurora({ theme }: { theme?: string }) {
  const drift1 = useSharedValue(0);
  const drift2 = useSharedValue(0);
  const drift3 = useSharedValue(0);
  const isDark = useThemeStore((s) => s.isDark);

  React.useEffect(() => {
    drift1.value = withRepeat(
      withTiming(1, { duration: 20000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    drift2.value = withRepeat(
      withTiming(1, { duration: 26000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    drift3.value = withRepeat(
      withTiming(1, { duration: 30000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const aurora1 = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift1.value - 0.5) * 50 },
      { translateY: (drift1.value - 0.5) * 30 },
      { scale: 1 + drift1.value * 0.05 },
    ],
  }));

  const aurora2 = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift2.value - 0.5) * -40 },
      { translateY: (drift2.value - 0.5) * 25 },
      { scale: 1 + drift2.value * 0.04 },
    ],
  }));

  const aurora3 = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift3.value - 0.5) * 30 },
      { translateY: (drift3.value - 0.5) * 20 },
      { scale: 1 + drift3.value * 0.03 },
    ],
  }));

  const isDesert = theme === "hijra" || theme === "desert";
  const isPalace = theme === "yussuf" || theme === "palace";

  // Base background color
  const bgColor = isDark
    ? "#0D0D12"
    : isDesert
    ? "#FCEFD2"
    : isPalace
    ? "#ECECE0"
    : "#F4EFE6";

  // Colors for Aurora circles
  const color1 = isDesert
    ? "#E29D52" // warm orange sand
    : isPalace
    ? "#012d1d" // jade
    : isDark
    ? "#012d1d"
    : "#88D8B0"; // default light green

  const color2 = isDesert
    ? "#E7C87A" // gold sand
    : isPalace
    ? "#D9AE52" // gold
    : isDark
    ? "#C99A3E"
    : "#9B2335"; // default light bordeaux

  const color3 = isDesert
    ? "#9A5B3E" // sunset bordeaux
    : isPalace
    ? "#3A7A61" // light jade
    : isDark
    ? "#ac2471"
    : "#D4A574"; // default light tan

  // Opacity adjustments based on dark/light
  const opacity1 = isDark ? 0.25 : isDesert ? 0.35 : isPalace ? 0.25 : 0.1;
  const opacity2 = isDark ? 0.04 : isDesert ? 0.3 : isPalace ? 0.25 : 0.06;
  const opacity3 = isDark ? 0.03 : isDesert ? 0.25 : isPalace ? 0.2 : 0.08;

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: bgColor,
      }}
    >
      <Animated.View
        style={[
          {
            position: "absolute",
            top: -H * 0.25,
            left: -W * 0.25,
            width: W * 1.5,
            height: H * 1.2,
            borderRadius: H,
            backgroundColor: color1,
            opacity: opacity1,
          },
          aurora1,
        ]}
      />

      <Animated.View
        style={[
          {
            position: "absolute",
            top: H * 0.15,
            right: -W * 0.35,
            width: W * 1.3,
            height: H * 1.0,
            borderRadius: H,
            backgroundColor: color2,
            opacity: opacity2,
          },
          aurora2,
        ]}
      />

      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: -H * 0.2,
            left: W * 0.1,
            width: W * 1.1,
            height: H * 0.6,
            borderRadius: H,
            backgroundColor: color3,
            opacity: opacity3,
          },
          aurora3,
        ]}
      />
    </View>
  );
}
