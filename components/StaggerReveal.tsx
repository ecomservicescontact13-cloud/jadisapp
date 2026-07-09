import React from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
} from "react-native-reanimated";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface StaggerRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
}

export default function StaggerReveal({
  children,
  delay = 0,
}: StaggerRevealProps) {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 18);
  const scale = useSharedValue(reducedMotion ? 1 : 0.96);

  React.useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withDelay(
      delay,
      withSpring(1, { stiffness: 300, damping: 28 })
    );
    translateY.value = withDelay(
      delay,
      withSpring(0, { stiffness: 300, damping: 28 })
    );
    scale.value = withDelay(
      delay,
      withSpring(1, { stiffness: 300, damping: 28 })
    );
  }, [delay, reducedMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: "100%",
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}
