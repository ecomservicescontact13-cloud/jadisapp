import React from "react";
import { View, Text, Modal, StyleSheet } from "react-native";
import { useTokens } from "./useTokens";
import NeoCard from "../NeoCard";
import NeoButton from "../NeoButton";
import JadeIcon from "../JadeIcon";
import PressableScale from "../PressableScale";
import JadeMascot from "../JadeMascot";

interface HelpTooltipProps {
  visible: boolean;
  title: string;
  description: string;
  stepText: string; // e.g. "1/5"
  icon: string;
  colorTheme?: "jade" | "gold" | "rose" | "default";
  onNext: () => void;
  onDismiss: () => void;
}

export default function HelpTooltip({
  visible,
  title,
  description,
  stepText,
  icon,
  colorTheme = "jade",
  onNext,
  onDismiss,
}: HelpTooltipProps) {
  const Tokens = useTokens();

  if (!visible) return null;

  // Determine colors based on the theme
  const getThemeConfig = () => {
    switch (colorTheme) {
      case "gold":
        return {
          primary: Tokens.colors.gold[700],
          bgLight: "rgba(217, 174, 82, 0.08)",
          borderColor: Tokens.colors.neo.gold,
          shadow: "gold" as const,
        };
      case "rose":
        return {
          primary: Tokens.colors.rose[700],
          bgLight: "rgba(155, 35, 53, 0.06)",
          borderColor: Tokens.colors.rose[200],
          shadow: "rose" as const,
        };
      case "jade":
      default:
        return {
          primary: Tokens.colors.neo.primary,
          bgLight: "rgba(1, 45, 29, 0.04)",
          borderColor: "rgba(1, 45, 29, 0.15)",
          shadow: "jade" as const,
        };
    }
  };

  const theme = getThemeConfig();

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onDismiss}
    >
      <View style={styles.backdrop}>
        <View style={styles.container}>
          {/* Decorative speech bubble arrow pointing upward (design detail) */}
          <View style={[styles.arrow, { borderBottomColor: Tokens.colors.neo.surfaceCard }]} />
          
          <NeoCard
            variant="soft"
            shadow={theme.shadow}
            shadowSize="lg"
            contentStyle={{ padding: 22, gap: 16 }}
          >
            {/* Header: Icon + Step indicator */}
            <View style={styles.header}>
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: theme.bgLight,
                    borderColor: theme.primary,
                  },
                ]}
              >
                <JadeIcon variant={icon as any} size={26} color={theme.primary} />
              </View>
              
              <View style={styles.stepBadge}>
                <Text style={[styles.stepText, { color: Tokens.colors.gold[600] }]}>
                  {stepText}
                </Text>
              </View>
            </View>

            {/* Content: Title & Text */}
            <View style={{ gap: 8 }}>
              <Text style={[styles.title, { color: Tokens.text.primary }]}>
                {title}
              </Text>
              <Text style={[styles.description, { color: Tokens.text.secondary }]}>
                {description}
              </Text>
            </View>

            {/* Mascot interaction bubble */}
            <View style={[styles.mascotRow, { backgroundColor: Tokens.colors.neo.greenPale }]}>
              <JadeMascot size={36} interactive={false} />
              <Text style={[styles.mascotTalk, { color: Tokens.text.secondary }]}>
                Tu vas adorer cette section ! 👋
              </Text>
            </View>

            {/* Actions: Skip + Next */}
            <View style={styles.actions}>
              <PressableScale onPress={onDismiss} scale={0.96}>
                <Text style={[styles.skipLabel, { color: Tokens.text.muted }]}>
                  Passer le guide
                </Text>
              </PressableScale>
              
              <NeoButton
                title={stepText.includes("5") || stepText.includes("5/5") ? "C'est parti !" : "Suivant"}
                variant={colorTheme === "gold" ? "gold" : colorTheme === "rose" ? "secondary" : "primary"}
                size="sm"
                onPress={onNext}
                icon={<JadeIcon variant="arrow" size={12} color={colorTheme === "gold" ? Tokens.colors.neo.primary : "#FFFFFF"} />}
              />
            </View>
          </NeoCard>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(13, 13, 18, 0.65)", // Semi-dark backdrop
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  container: {
    width: "100%",
    maxWidth: 380,
    alignItems: "center",
    position: "relative",
  },
  arrow: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 12,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    marginBottom: -1,
    zIndex: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  stepBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: "rgba(217,174,82,0.12)",
  },
  stepText: {
    fontFamily: "InterSemiBold",
    fontSize: 12,
  },
  title: {
    fontFamily: "MerriweatherSemiBold",
    fontSize: 20,
    lineHeight: 26,
  },
  description: {
    fontFamily: "Inter",
    fontSize: 14,
    lineHeight: 20,
  },
  mascotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  mascotTalk: {
    fontFamily: "InterItalic",
    fontSize: 12,
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 6,
  },
  skipLabel: {
    fontFamily: "InterMedium",
    fontSize: 13,
    textDecorationLine: "underline",
  },
});
