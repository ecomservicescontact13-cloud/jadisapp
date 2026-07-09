import React from "react";
import { ViewStyle, StyleProp } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useTokens } from "./useTokens";

export interface SkeletonCardProps {
  height?: number;
  width?: number | string;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

export default function SkeletonCard({
  height = 96,
  width = "100%",
  borderRadius,
  style,
  children,
}: SkeletonCardProps) {
  const Tokens = useTokens();
  const opacity = useSharedValue(1);

  React.useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.55, { duration: 900 }),
      -1,
      true
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius: borderRadius ?? Tokens.radii.xl,
          backgroundColor: Tokens.colors.neo.surfaceContainer,
          borderWidth: 1,
          borderColor: Tokens.colors.neo.outline,
          overflow: "hidden",
        },
        animatedStyle,
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}
