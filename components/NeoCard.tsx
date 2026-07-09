import React from "react";
import { View, ViewStyle, StyleProp } from "react-native";
import { useTokens } from "./design/useTokens";

export interface NeoCardProps {
  children: React.ReactNode;
  variant?: "filled" | "outlined" | "soft" | "green" | "pink" | "gold";
  shadow?: "jade" | "rose" | "gold" | "none";
  shadowSize?: "sm" | "lg";
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

export default function NeoCard({
  children,
  variant = "outlined",
  shadow = "jade",
  shadowSize = "sm",
  style,
  contentStyle,
}: NeoCardProps) {
  const Tokens = useTokens();

  const colors = {
    filled: {
      backgroundColor: Tokens.colors.neo.primary,
      borderColor: Tokens.colors.neo.primary,
    },
    outlined: {
      backgroundColor: Tokens.colors.neo.surfaceCard,
      borderColor: Tokens.colors.neo.primary,
    },
    soft: {
      backgroundColor: Tokens.colors.neo.surfaceContainerLow,
      borderColor: Tokens.colors.neo.outline,
    },
    green: {
      backgroundColor: Tokens.colors.neo.greenPale,
      borderColor: Tokens.colors.neo.primary,
    },
    pink: {
      backgroundColor: Tokens.colors.neo.pinkPale,
      borderColor: Tokens.colors.neo.secondary,
    },
    gold: {
      backgroundColor: Tokens.colors.neo.gold,
      borderColor: Tokens.colors.neo.primary,
    },
  };

  const shadows = {
    jade: shadowSize === "lg" ? Tokens.shadows.neoJadeLg : Tokens.shadows.neoJade,
    rose: shadowSize === "lg" ? Tokens.shadows.neoRoseLg : Tokens.shadows.neoRose,
    gold: shadowSize === "lg" ? Tokens.shadows.neoGoldLg : Tokens.shadows.neoGold,
    none: {},
  };

  const color = colors[variant];
  const shadowStyle = shadows[shadow];

  return (
    <View
      style={[
        {
          borderRadius: Tokens.radii.xl,
          borderWidth: 1.5,
          overflow: "hidden",
          ...color,
          ...shadowStyle,
        },
        style,
      ]}
    >
      <View style={[{ padding: Tokens.spacing[5] }, contentStyle]}>{children}</View>
    </View>
  );
}
