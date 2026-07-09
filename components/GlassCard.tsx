import React from "react";
import { View, ViewStyle, StyleProp } from "react-native";
import { BlurView } from "expo-blur";
import { useTokens } from "./design/useTokens";
import GlassShimmer from "./GlassShimmer";

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  shimmer?: boolean;
  shimmerWidth?: number;
}

export default function GlassCard({
  children,
  style,
  contentStyle,
  shimmer = true,
  shimmerWidth = 80,
}: GlassCardProps) {
  const Tokens = useTokens();

  return (
    <View
      style={[
        {
          borderRadius: Tokens.radii.xl,
          overflow: "hidden",
          backgroundColor: Tokens.colors.glass.background,
          borderWidth: 1,
          borderColor: Tokens.colors.glass.border,
          shadowColor: Tokens.colors.ink[900],
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.04,
          shadowRadius: 16,
          elevation: 3,
        },
        style,
      ]}
    >
      <BlurView
        intensity={35}
        tint="light"
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
        }}
      />
      {shimmer && <GlassShimmer width={shimmerWidth} />}
      <View style={[{ position: "relative", zIndex: 1 }, contentStyle]}>{children}</View>
    </View>
  );
}
