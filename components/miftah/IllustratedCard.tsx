import React from "react";
import { View, Text, Image, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import PressableScale from "../PressableScale";
import JadeIcon from "../JadeIcon";
import { type JadisCard, type CardRarity } from "../../store/cardsStore";

interface IllustratedCardProps {
  card: JadisCard;
  owned: boolean;
  keysBalance: number;
  onUnlock: () => void;
  index?: number;
}

const RARITY_LABELS: Record<CardRarity, string> = {
  common: "Commune",
  rare: "Rare",
  epic: "Épique",
  legendary: "Légendaire",
};

export default function IllustratedCard({
  card,
  owned,
  keysBalance,
  onUnlock,
  index = 0,
}: IllustratedCardProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const { width } = useWindowDimensions();
  const canUnlock = keysBalance >= card.keyCost;

  const scale = useSharedValue(reducedMotion ? 1 : 0.92);
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 24);

  React.useEffect(() => {
    if (reducedMotion) return;
    const delay = 200 + index * 120;
    scale.value = withDelay(delay, withSpring(1, { stiffness: 280, damping: 24 }));
    opacity.value = withDelay(delay, withSpring(1, { stiffness: 280, damping: 24 }));
    translateY.value = withDelay(delay, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: translateY.value }],
    opacity: opacity.value,
  }));

  // Ratio carte tarot ~ 1 : 1.75
  const cardWidth = Math.min(width - 64, 320);
  const cardHeight = cardWidth * 1.75;

  return (
    <Animated.View style={[{ alignItems: "center" }, animatedStyle]}>
      <PressableScale onPress={owned ? undefined : onUnlock} scale={0.97} disabled={owned}>
        <View
          style={{
            width: cardWidth,
            height: cardHeight,
            borderRadius: 22,
            overflow: "hidden",
            backgroundColor: card.color,
            borderWidth: 3,
            borderColor: card.accentColor,
            shadowColor: card.color,
            shadowOffset: { width: 0, height: 14 },
            shadowOpacity: owned ? 0.22 : 0.12,
            shadowRadius: 32,
            elevation: owned ? 10 : 6,
          }}
        >
          {/* Illustration */}
          {card.image ? (
            <Image
              source={card.image}
              style={{ width: cardWidth, height: cardHeight }}
              resizeMode="cover"
            />
          ) : (
            <View
              style={{
                flex: 1,
                backgroundColor: `${card.color}18`,
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
              }}
            >
              <View
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  backgroundColor: `${card.accentColor}25`,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                <JadeIcon variant="star" size={36} color={card.accentColor} />
              </View>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 28,
                  color: ThemeTokens.colors.ink[900],
                  textAlign: "center",
                }}
              >
                {card.name}
              </Text>
            </View>
          )}

          {/* Badge rarity */}
          <View
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              backgroundColor: "rgba(255,255,255,0.92)",
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: card.accentColor,
            }}
          >
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 9,
                letterSpacing: 0.6,
                color: card.color,
                textTransform: "uppercase",
              }}
            >
              {RARITY_LABELS[card.rarity]}
            </Text>
          </View>

          {/* Badge owned */}
          {owned && (
            <View
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: card.color,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: "#FFFFFF",
              }}
            >
              <JadeIcon variant="check" size={18} color="#FFFFFF" />
            </View>
          )}

          {/* Overlay lock */}
          {!owned && !canUnlock && (
            <View
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.35)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "rgba(255,255,255,0.95)",
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  borderRadius: 16,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <JadeIcon variant="key" size={16} color={ThemeTokens.colors.ink[400]} />
                <Text
                  style={{
                    fontFamily: "InterBold",
                    fontSize: 14,
                    color: ThemeTokens.colors.ink[700],
                  }}
                >
                  {card.keyCost}
                </Text>
              </View>
            </View>
          )}
        </View>
      </PressableScale>

      {/* Infos sous la carte */}
      <View style={{ marginTop: 16, alignItems: "center", paddingHorizontal: 12, maxWidth: cardWidth }}>
        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: 22,
            color: ThemeTokens.colors.ink[900],
            textAlign: "center",
          }}
        >
          {card.title}
        </Text>
        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 12,
            color: card.color,
            textAlign: "center",
            marginTop: 2,
          }}
        >
          {card.subtitle}
        </Text>

        {owned ? (
          <View
            style={{
              marginTop: 12,
              backgroundColor: `${card.color}12`,
              borderRadius: 14,
              paddingHorizontal: 14,
              paddingVertical: 10,
              borderWidth: 1,
              borderColor: `${card.color}25`,
              width: "100%",
            }}
          >
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 11,
                color: card.color,
                textTransform: "uppercase",
                letterSpacing: 0.5,
                marginBottom: 2,
              }}
            >
              Débloqué
            </Text>
            <Text
              style={{
                fontFamily: "InterRegular",
                fontSize: 12,
                color: ThemeTokens.colors.ink[600],
              }}
            >
              {card.unlockedFeature} · {card.featureDescription}
            </Text>
          </View>
        ) : (
          <View
            style={{
              marginTop: 12,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              backgroundColor: canUnlock ? `${card.color}12` : ThemeTokens.colors.ink[50],
              borderRadius: 14,
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderWidth: 1,
              borderColor: canUnlock ? `${card.color}25` : "transparent",
            }}
          >
            <JadeIcon variant="key" size={14} color={canUnlock ? card.color : ThemeTokens.colors.ink[400]} />
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 13,
                color: canUnlock ? ThemeTokens.colors.ink[900] : ThemeTokens.colors.ink[500],
              }}
            >
              {card.keyCost} clés pour débloquer
            </Text>
          </View>
        )}
      </View>
    </Animated.View>
  );
}
