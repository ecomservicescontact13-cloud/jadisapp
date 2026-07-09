import React from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useTokens } from "./design/useTokens";

const { width: W, height: H } = Dimensions.get("window");

export default function Atmosphere() {
  const Tokens = useTokens();
  const breathe = useSharedValue(0);

  React.useEffect(() => {
    breathe.value = withRepeat(
      withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const roseStyle = useAnimatedStyle(() => ({
    opacity: 0.28 + breathe.value * 0.08,
    transform: [{ scale: 1 + breathe.value * 0.04 }],
  }));

  const jadeStyle = useAnimatedStyle(() => ({
    opacity: 0.22 + (1 - breathe.value) * 0.08,
    transform: [{ scale: 1 + (1 - breathe.value) * 0.04 }],
  }));

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: Tokens.surfaces.bg,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={[
          {
            position: "absolute",
            top: -H * 0.15,
            right: -W * 0.25,
            width: W * 0.9,
            height: W * 0.9,
            borderRadius: (W * 0.9) / 2,
            backgroundColor: Tokens.colors.rose[500],
          },
          roseStyle,
        ]}
      />
      <Animated.View
        style={[
          {
            position: "absolute",
            top: H * 0.08,
            left: -W * 0.3,
            width: W * 0.8,
            height: W * 0.8,
            borderRadius: (W * 0.8) / 2,
            backgroundColor: Tokens.colors.jade[200],
          },
          jadeStyle,
        ]}
      />
      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: -H * 0.1,
            left: W * 0.15,
            width: W * 0.7,
            height: W * 0.7,
            borderRadius: (W * 0.7) / 2,
            backgroundColor: Tokens.colors.gold[200],
            opacity: 0.18,
          },
          jadeStyle,
        ]}
      />
    </View>
  );
}
