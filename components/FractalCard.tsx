import React from "react";
import { View, Text } from "react-native";
import { useTokens } from "./design/useTokens";
import NeoCard from "./NeoCard";
import NeoButton from "./NeoButton";
import JadeIcon from "./JadeIcon";

export interface FractalCardProps {
  title: string;
  subtitle: string;
  source: string;
  onComplete?: () => void;
  completed?: boolean;
}

export default function FractalCard({
  title,
  subtitle,
  source,
  onComplete,
  completed = false,
}: FractalCardProps) {
  const Tokens = useTokens();
  return (
    <NeoCard variant="outlined" shadow="jade" shadowSize="lg">
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: Tokens.colors.neo.greenLight,
        }}
      />
      <View style={{ gap: 14 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <JadeIcon variant="leaf" size={20} color={Tokens.colors.neo.secondary} />
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 11,
              letterSpacing: 1.5,
              color: Tokens.colors.neo.secondary,
              textTransform: "uppercase",
            }}
          >
            Fractal du jour
          </Text>
        </View>

        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 24,
            fontStyle: "italic",
            color: Tokens.colors.neo.primary,
            lineHeight: 32,
          }}
        >
          "{title}"
        </Text>

        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 14,
            color: Tokens.colors.neo.outline,
            lineHeight: 20,
          }}
        >
          {subtitle}
        </Text>

        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 11,
            color: Tokens.colors.neo.outline,
            opacity: 0.7,
          }}
        >
          {source}
        </Text>

        <NeoButton
          title={completed ? "Réalisé" : "Marquer comme réalisé"}
          variant="primary"
          shadow="rose"
          size="sm"
          onPress={onComplete}
          style={{ alignSelf: "flex-start", marginTop: 4 }}
          icon={completed ? <JadeIcon variant="check" size={16} color="#FFFFFF" /> : undefined}
        />
      </View>
    </NeoCard>
  );
}
