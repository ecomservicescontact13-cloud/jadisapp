import React from "react";
import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { useReducedMotion } from "../hooks/useReducedMotion";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PressableScaleProps extends Omit<PressableProps, "style"> {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  scale?: number;
  disabled?: boolean;
}

export default function PressableScale({
  children,
  style,
  scale = 0.96,
  disabled = false,
  ...props
}: PressableScaleProps) {
  const pressed = useSharedValue(1);
  const reducedMotion = useReducedMotion();

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value }],
  }));

  return (
    <AnimatedPressable
      {...props}
      disabled={disabled}
      onPressIn={(e) => {
        if (!disabled && !reducedMotion) {
          pressed.value = withSpring(scale, { stiffness: 400, damping: 30 });
        }
        props.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        if (!reducedMotion) {
          pressed.value = withSpring(1, { stiffness: 400, damping: 30 });
        }
        props.onPressOut?.(e);
      }}
      style={[style, animStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}
