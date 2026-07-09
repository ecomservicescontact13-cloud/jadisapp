import React from "react";
import { Text, View, ViewStyle, TextStyle } from "react-native";

interface BrandText3DProps {
  children: string;
  size?: number;
  color?: string;
  shadowColor?: string;
  style?: ViewStyle;
}

/**
 * BrandText3D — Logo JADIS avec ombre rose offset (style landing page)
 *
 * Comme React Native ne supporte pas les text-shadow multiples,
 * on superpose 3 Text : ombre 2, ombre 1, puis texte principal.
 */
export default function BrandText3D({
  children,
  size = 72,
  color = "#1B4332",
  shadowColor = "#9B2335",
  style,
}: BrandText3DProps) {
  const textStyle: TextStyle = {
    fontFamily: "MerriweatherExtraBold",
    fontSize: size,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: -size * 0.04,
    lineHeight: size * 0.95,
    color,
  };

  return (
    <View style={[{ alignItems: "center", justifyContent: "center" }, style]}>
      {/* Back shadow */}
      <Text
        style={[
          textStyle,
          {
            position: "absolute",
            color: `${shadowColor}99`,
            transform: [{ translateX: size * 0.055 }, { translateY: size * 0.055 }],
          },
        ]}
        allowFontScaling={false}
      >
        {children}
      </Text>
      {/* Front shadow */}
      <Text
        style={[
          textStyle,
          {
            position: "absolute",
            color: shadowColor,
            transform: [{ translateX: size * 0.027 }, { translateY: size * 0.027 }],
          },
        ]}
        allowFontScaling={false}
      >
        {children}
      </Text>
      {/* Main text */}
      <Text style={textStyle} allowFontScaling={false}>
        {children}
      </Text>
    </View>
  );
}
