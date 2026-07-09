import React from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

const { width: W, height: H } = Dimensions.get("window");

/**
 * AuroraBackground — Halo organique animé en fond
 *
 * Fond crème plus profond et chaud, avec des halos jade, rosehot et doré
 * pour créer du contraste et de la texture.
 * Rendu GPU-only via Reanimated, sans setState.
 */
export default function AuroraBackground() {
  const drift = useSharedValue(0);
  const drift2 = useSharedValue(0);

  React.useEffect(() => {
    drift.value = withRepeat(
      withTiming(1, { duration: 18000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    drift2.value = withRepeat(
      withTiming(1, { duration: 24000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const aurora1 = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift.value - 0.5) * 50 },
      { translateY: (drift.value - 0.5) * 36 },
      { rotate: `${(drift.value - 0.5) * 4}deg` },
      { scale: 1 + drift.value * 0.05 },
    ],
  }));

  const aurora2 = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift2.value - 0.5) * -36 },
      { translateY: (drift2.value - 0.5) * 24 },
      { rotate: `${(drift2.value - 0.5) * -3}deg` },
      { scale: 1 + drift2.value * 0.04 },
    ],
  }));

  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: "#F5EDE0",
      }}
    >
      {/* Base warm layers */}
      <View
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "#EDE3D3",
          opacity: 0.55,
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: H * 0.45,
          backgroundColor: "#E4D6C2",
          opacity: 0.4,
          borderBottomLeftRadius: W * 0.5,
          borderBottomRightRadius: W * 0.3,
        }}
      />

      {/* Aurora layer 1 — jade */}
      <Animated.View
        style={[
          {
            position: "absolute",
            top: -H * 0.3,
            left: -W * 0.3,
            width: W * 1.6,
            height: H * 1.6,
            backgroundColor: "#88D8B0",
            opacity: 0.1,
            borderRadius: W,
          },
          aurora1,
        ]}
      />

      {/* Aurora layer 2 — rose */}
      <Animated.View
        style={[
          {
            position: "absolute",
            top: H * 0.2,
            right: -W * 0.4,
            width: W * 1.4,
            height: H * 1.2,
            backgroundColor: "#9B2335",
            opacity: 0.08,
            borderRadius: W,
          },
          aurora2,
        ]}
      />

      {/* Aurora layer 3 — gold */}
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: -H * 0.3,
            left: W * 0.1,
            width: W * 1.2,
            height: H * 0.8,
            backgroundColor: "#D4A574",
            opacity: 0.08,
            borderRadius: W,
          },
          aurora1,
        ]}
      />
    </View>
  );
}
