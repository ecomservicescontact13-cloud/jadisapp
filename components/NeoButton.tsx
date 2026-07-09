import React from "react";
import { Text, ViewStyle, StyleProp, TextStyle, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { useTokens } from "./design/useTokens";
import { useReducedMotion } from "../hooks/useReducedMotion";

export interface NeoButtonProps {
  title?: string;
  children?: React.ReactNode;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "green" | "gold" | "ghost" | "tertiary";
  shadow?: "jade" | "rose" | "gold";
  size?: "sm" | "md" | "lg";
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: React.ReactNode;
  disabled?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function NeoButton({
  title,
  children,
  onPress,
  variant = "primary",
  shadow = variant === "secondary" ? "rose" : "jade",
  size = "md",
  style,
  textStyle,
  icon,
  disabled = false,
}: NeoButtonProps) {
  const reducedMotion = useReducedMotion();
  const Tokens = useTokens();
  const pressed = useSharedValue(0);

  const handlePressIn = () => {
    if (!disabled && !reducedMotion) {
      pressed.value = withSpring(1, { stiffness: 600, damping: 35 });
    }
  };

  const handlePressOut = () => {
    if (!disabled && !reducedMotion) {
      pressed.value = withSpring(0, { stiffness: 600, damping: 35 });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * 0.03 }],
    shadowOpacity: variant === "ghost" || variant === "tertiary" ? 0 : 0.12 - pressed.value * 0.04,
  }));

  const colors = {
    primary: {
      backgroundColor: Tokens.colors.neo.primary,
      borderColor: Tokens.colors.neo.primary,
      color: Tokens.colors.white,
    },
    secondary: {
      backgroundColor: Tokens.colors.neo.secondary,
      borderColor: Tokens.colors.neo.secondary,
      color: Tokens.colors.white,
    },
    green: {
      backgroundColor: Tokens.colors.neo.greenPale,
      borderColor: Tokens.colors.neo.primary,
      color: Tokens.colors.neo.primary,
    },
    gold: {
      backgroundColor: Tokens.colors.neo.gold,
      borderColor: Tokens.colors.neo.primary,
      color: Tokens.colors.neo.primary,
    },
    ghost: {
      backgroundColor: "transparent",
      borderColor: Tokens.colors.neo.outline,
      color: Tokens.colors.neo.primary,
    },
    tertiary: {
      backgroundColor: Tokens.colors.neo.surfaceCard,
      borderColor: Tokens.colors.neo.outline,
      color: Tokens.colors.neo.primary,
    },
  };

  const shadows = {
    jade: Tokens.shadows.neoJade,
    rose: Tokens.shadows.neoRose,
    gold: Tokens.shadows.neoGold,
  };

  const theme = colors[variant];
  const shadowStyle = variant === "ghost" || variant === "tertiary" ? {} : shadows[shadow];

  const padding = {
    sm: { vertical: 10, horizontal: 16 },
    md: { vertical: 13, horizontal: 22 },
    lg: { vertical: 16, horizontal: 32 },
  }[size];

  const fontSize = size === "sm" ? 12 : size === "md" ? 13 : 15;

  const label = title ?? children;

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        {
          borderRadius: Tokens.radii.full,
          borderWidth: 1.5,
          opacity: disabled ? 0.5 : 1,
          ...theme,
          ...shadowStyle,
        },
        animatedStyle,
        style,
      ]}
    >
      <Animated.View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: Tokens.spacing[2],
          paddingVertical: padding.vertical,
          paddingHorizontal: padding.horizontal,
        }}
      >
        {icon}
        <Text
          style={[
            {
              fontFamily: "InterSemiBold",
              fontSize,
              letterSpacing: 0.4,
              textTransform: "uppercase",
              color: theme.color,
            },
            textStyle,
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </AnimatedPressable>
  );
}
