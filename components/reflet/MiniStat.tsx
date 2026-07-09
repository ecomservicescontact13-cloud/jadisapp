import React from "react";
import { View, Text } from "react-native";
import JadeIcon from "../JadeIcon";

import { useTokens } from "../design/useTokens";

interface MiniStatProps {
  icon: React.ComponentProps<typeof JadeIcon>["variant"];
  value: string;
  label: string;
  color?: string;
}

export default function MiniStat({
  icon,
  value,
  label,
  color,
}: MiniStatProps) {
  const Tokens = useTokens();
  const ThemeTokens = useTokens();
  const resolvedColor = color ?? Tokens.colors.jade[500];

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        gap: 10,
        paddingVertical: 16,
        paddingHorizontal: 8,
        backgroundColor: ThemeTokens.colors.neo.surfaceCard,
        borderRadius: Tokens.radii.lg,
        borderWidth: 1.5,
        borderColor: ThemeTokens.colors.neo.primary,
        shadowColor: ThemeTokens.colors.neo.primary,
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 1,
        shadowRadius: 0,
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: `${resolvedColor}16`,
          alignItems: "center",
          justifyContent: "center",
          borderWidth: 1.5,
          borderColor: ThemeTokens.colors.neo.primary,
        }}
      >
        <JadeIcon variant={icon} size={20} color={resolvedColor} />
      </View>
      <Text
        style={{
          fontFamily: "InterBold",
          fontSize: 12,
          color: ThemeTokens.colors.neo.primary,
          textAlign: "center",
        }}
        numberOfLines={1}
      >
        {value}
      </Text>
      <Text
        style={{
          fontFamily: "InterSemiBold",
          fontSize: 9,
          color: ThemeTokens.text.muted,
          textTransform: "uppercase",
          letterSpacing: 0.6,
          textAlign: "center",
        }}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}
