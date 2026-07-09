import React from "react";
import { View, Text, Pressable, ViewStyle, StyleProp } from "react-native";
import { useTokens } from "./useTokens";
import NeoCard from "../NeoCard";
import JadeIcon from "../JadeIcon";

export interface EmptyStateProps {
  icon: React.ComponentProps<typeof JadeIcon>["variant"];
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  style,
}: EmptyStateProps) {
  const Tokens = useTokens();

  return (
    <NeoCard variant="soft" shadow="jade" shadowSize="lg" style={[{ alignItems: "center" }, style]}>
      <View style={{ alignItems: "center", paddingVertical: 8 }}>
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: Tokens.colors.neo.greenPale,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: Tokens.spacing[4],
            borderWidth: 3,
            borderColor: Tokens.colors.neo.primary,
          }}
        >
          <JadeIcon variant={icon} size={40} color={Tokens.colors.neo.primary} />
        </View>
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 24,
            color: Tokens.text.onLight,
            textAlign: "center",
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            fontFamily: "Inter",
            fontSize: 14,
            color: Tokens.text.muted,
            textAlign: "center",
            marginTop: Tokens.spacing[2],
            lineHeight: 21,
            maxWidth: 280,
          }}
        >
          {description}
        </Text>
        {actionLabel && onAction && (
          <Pressable
            onPress={onAction}
            style={({ pressed }) => ({
              marginTop: Tokens.spacing[5],
              paddingHorizontal: Tokens.spacing[6],
              paddingVertical: Tokens.spacing[3],
              borderRadius: Tokens.radii.full,
              backgroundColor: Tokens.colors.neo.primary,
              opacity: pressed ? 0.9 : 1,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
          >
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 14,
                color: Tokens.colors.white,
              }}
            >
              {actionLabel}
            </Text>
          </Pressable>
        )}
      </View>
    </NeoCard>
  );
}
