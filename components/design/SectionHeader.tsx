import React from "react";
import { View, Text } from "react-native";
import { useTokens } from "./useTokens";

interface SectionHeaderProps {
  overline: string;
  title?: string;
  subtitle?: string;
  align?: "left" | "center";
  badge?: string | number;
  light?: boolean;
}

export default function SectionHeader({
  overline,
  title,
  subtitle,
  align = "left",
  badge,
  light = false,
}: SectionHeaderProps) {
  const Tokens = useTokens();
  const isCenter = align === "center";

  return (
    <View style={{ marginBottom: Tokens.spacing[4], alignItems: isCenter ? "center" : "flex-start" }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: Tokens.spacing[2],
          marginBottom: Tokens.spacing[1] + Tokens.spacing[2] / 2, // ~6
        }}
      >
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 10,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: light ? Tokens.colors.gold[300] : Tokens.colors.gold[600],
          }}
        >
          {overline}
        </Text>
        {badge !== undefined && (
          <View
            style={{
              paddingHorizontal: 7,
              paddingVertical: 2,
              borderRadius: Tokens.radii.full,
              backgroundColor: light ? "rgba(201,154,62,0.25)" : Tokens.colors.gold[100],
            }}
          >
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 9,
                color: light ? Tokens.colors.gold[200] : Tokens.colors.gold[700],
              }}
            >
              {badge}
            </Text>
          </View>
        )}
      </View>
      {title && (
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 26,
            color: light ? Tokens.colors.white : Tokens.text.onLight,
            letterSpacing: -0.3,
            textAlign: align,
            lineHeight: 30,
          }}
        >
          {title}
        </Text>
      )}
      {subtitle && (
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 13,
            color: light ? "rgba(255,255,255,0.72)" : Tokens.text.muted,
            textAlign: align,
            marginTop: Tokens.spacing[1],
            lineHeight: 19,
            maxWidth: isCenter ? 280 : undefined,
          }}
        >
          {subtitle}
        </Text>
      )}
    </View>
  );
}
