import React from "react";
import { View, Text, Pressable, Modal, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import GlassCard from "../GlassCard";
import NeoButton from "../NeoButton";
import { type JadisCard } from "../../store/cardsStore";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CardUnlockModalProps {
  card: JadisCard | null;
  visible: boolean;
  keysBalance: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function CardUnlockModal({
  card,
  visible,
  keysBalance,
  onConfirm,
  onCancel,
}: CardUnlockModalProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const { width, height } = useWindowDimensions();

  const backdropOpacity = useSharedValue(0);
  const cardScale = useSharedValue(reducedMotion ? 1 : 0.88);
  const cardOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const cardY = useSharedValue(reducedMotion ? 0 : 24);

  const [internalVisible, setInternalVisible] = React.useState(visible);

  React.useEffect(() => {
    if (visible) {
      setInternalVisible(true);
      if (!reducedMotion) {
        backdropOpacity.value = withTiming(1, { duration: 220 });
        cardScale.value = withSpring(1, { stiffness: 340, damping: 26 });
        cardOpacity.value = withTiming(1, { duration: 260 });
        cardY.value = withSpring(0, { stiffness: 340, damping: 26 });
      }
    } else {
      if (!reducedMotion) {
        backdropOpacity.value = withTiming(0, { duration: 180 });
        cardScale.value = withTiming(0.94, { duration: 180 });
        cardOpacity.value = withTiming(0, { duration: 180 });
        cardY.value = withTiming(12, { duration: 180 });
      }
      const timer = setTimeout(() => setInternalVisible(false), reducedMotion ? 0 : 200);
      return () => clearTimeout(timer);
    }
  }, [visible, reducedMotion]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ scale: cardScale.value }, { translateY: cardY.value }],
  }));

  if (!card || !internalVisible) return null;

  const canAfford = keysBalance >= card.keyCost;

  return (
    <Modal transparent visible={internalVisible} animationType="none" onRequestClose={onCancel}>
      <AnimatedPressable
        onPress={onCancel}
        style={[
          {
            position: "absolute",
            top: 0,
            left: 0,
            width,
            height,
            backgroundColor: "rgba(8, 28, 21, 0.45)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
          },
          backdropStyle,
        ]}
      >
        <Animated.View style={cardStyle} onStartShouldSetResponder={() => true}>
          <GlassCard
            style={{
              width: Math.min(width - 48, 360),
              borderRadius: 28,
              borderColor: `${card.color}40`,
              borderWidth: 1.5,
            }}
            contentStyle={{ padding: 24 }}
            shimmerWidth={120}
          >
            {/* Icône terrain */}
            <View
              style={{
                alignSelf: "flex-start",
                backgroundColor: `${card.color}15`,
                paddingHorizontal: 12,
                paddingVertical: 5,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: `${card.color}30`,
                marginBottom: 16,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 10,
                  letterSpacing: 0.8,
                  color: card.color,
                  textTransform: "uppercase",
                }}
              >
                {card.theme === "desert" ? "Désert" : card.theme === "oasis" ? "Oasis" : "Jardin"}
              </Text>
            </View>

            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 26,
                color: ThemeTokens.colors.ink[900],
                marginBottom: 6,
              }}
            >
              Débloquer {card.name} ?
            </Text>

            <Text
              style={{
                fontFamily: "InterRegular",
                fontSize: 14,
                color: ThemeTokens.colors.ink[500],
                lineHeight: 21,
                marginBottom: 20,
              }}
            >
              Cette carte débloque{" "}
              <Text style={{ fontFamily: "InterSemiBold", color: ThemeTokens.colors.ink[700] }}>
                {card.unlockedFeature}
              </Text>
              .{`\n`}Tu vas dépenser{" "}
              <Text style={{ fontFamily: "InterSemiBold", color: card.color }}>
                {card.keyCost} clés
              </Text>
              .
            </Text>

            {/* Solde */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: ThemeTokens.colors.cream[100],
                borderRadius: 16,
                padding: 14,
                marginBottom: 20,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterRegular",
                  fontSize: 13,
                  color: ThemeTokens.colors.ink[500],
                }}
              >
                Solde actuel
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    backgroundColor: ThemeTokens.colors.gold[500],
                    transform: [{ rotate: "45deg" }],
                    marginRight: 8,
                  }}
                />
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 15,
                    color: ThemeTokens.colors.ink[900],
                  }}
                >
                  {keysBalance}
                </Text>
              </View>
            </View>

            {/* Actions */}
            <View style={{ gap: 12 }}>
              <NeoButton
                variant="gold"
                size="md"
                onPress={onConfirm}
                disabled={!canAfford}
                style={{ opacity: canAfford ? 1 : 0.6 }}
              >
                {canAfford ? `Débloquer pour ${card.keyCost} clés` : "Clés insuffisantes"}
              </NeoButton>
              <NeoButton variant="secondary" size="md" onPress={onCancel}>
                Annuler
              </NeoButton>
            </View>
          </GlassCard>
        </Animated.View>
      </AnimatedPressable>
    </Modal>
  );
}
