import React from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { useTokens } from "./design/useTokens";

/**
 * GlassShimmer — reflet lumineux qui traverse les cartes glassmorphism
 *
 * Usage : placer comme enfant direct d'une carte avec overflow: hidden.
 * L'effet est très subtil (2.5s de passage, cycle total 10s).
 */
export default function GlassShimmer({ width = 80 }: { width?: number }) {
  const Tokens = useTokens();
  const translateX = useSharedValue(-width * 2);

  React.useEffect(() => {
    translateX.value = withDelay(
      3000,
      withRepeat(
        withTiming(600, { duration: 2500, easing: Easing.inOut(Easing.quad) }),
        -1,
        false
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { rotate: "-20deg" }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          top: -50,
          left: -100,
          width,
          height: "200%",
          backgroundColor: Tokens.colors.glass.shimmer,
        },
        style,
      ]}
    />
  );
}
