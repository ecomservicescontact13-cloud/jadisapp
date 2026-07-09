import React from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useFocusEffect } from "expo-router";

interface ScreenTransitionProps {
  children: React.ReactNode;
}

/**
 * ScreenTransition — Transition fluide au focus d'un écran tab
 *
 * Ajoute un léger fade + slide up à chaque navigation vers l'écran,
 * rendant le changement de tab plus doux et premium.
 */
export default function ScreenTransition({ children }: ScreenTransitionProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(16);

  useFocusEffect(
    React.useCallback(() => {
      opacity.value = 0;
      translateY.value = 16;

      const timeout = setTimeout(() => {
        opacity.value = withTiming(1, {
          duration: 350,
          easing: Easing.out(Easing.cubic),
        });
        translateY.value = withTiming(0, {
          duration: 350,
          easing: Easing.out(Easing.cubic),
        });
      }, 30);

      return () => clearTimeout(timeout);
    }, [])
  );

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ flex: 1 }, style]}>
      {children}
    </Animated.View>
  );
}
