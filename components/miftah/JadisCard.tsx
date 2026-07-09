import React from "react";
import { View, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from "react-native-svg";
import { useTokens } from "../design/useTokens";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import PressableScale from "../PressableScale";
import GlassCard from "../GlassCard";
import { type JadisCard } from "../../store/cardsStore";

interface JadisCardProps {
  card: JadisCard;
  owned: boolean;
  keysBalance: number;
  onUnlock: () => void;
  index?: number;
}

function CardPattern({ theme, color }: { theme: JadisCard["theme"]; color: string }) {
  if (theme === "desert") {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 200 120" preserveAspectRatio="none">
        <Path
          d="M0 120 L0 80 Q30 60 60 80 T120 70 T180 85 L200 90 L200 120 Z"
          fill={color}
          fillOpacity={0.15}
        />
        <Path
          d="M0 120 L0 95 Q40 85 80 100 T160 95 L200 105 L200 120 Z"
          fill={color}
          fillOpacity={0.1}
        />
      </Svg>
    );
  }
  if (theme === "oasis") {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 200 120" preserveAspectRatio="none">
        <Circle cx="160" cy="30" r="20" fill={color} fillOpacity={0.2} />
        <Path
          d="M100 120 Q100 70 130 70 Q160 70 160 120"
          fill={color}
          fillOpacity={0.2}
        />
        <Path
          d="M130 120 Q130 60 150 60 Q170 60 170 120"
          fill={color}
          fillOpacity={0.15}
        />
      </Svg>
    );
  }
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 120" preserveAspectRatio="none">
      <Path
        d="M20 120 Q20 90 40 90 Q60 90 60 120"
        fill={color}
        fillOpacity={0.15}
      />
      <Path
        d="M140 120 Q140 80 160 80 Q180 80 180 120"
        fill={color}
        fillOpacity={0.2}
      />
      <Circle cx="150" cy="70" r="8" fill={color} fillOpacity={0.25} />
      <Circle cx="170" cy="60" r="6" fill={color} fillOpacity={0.2} />
    </Svg>
  );
}

export default function JadisCardItem({
  card,
  owned,
  keysBalance,
  onUnlock,
  index = 0,
}: JadisCardProps) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const canUnlock = keysBalance >= card.keyCost;

  const scale = useSharedValue(reducedMotion ? 1 : 0.92);
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 20);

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

  return (
    <Animated.View style={animatedStyle}>
      <PressableScale onPress={owned ? undefined : onUnlock} scale={0.97} disabled={owned}>
        <GlassCard
          style={{
            borderRadius: 28,
            borderWidth: 2,
            borderColor: owned ? `${card.color}50` : "rgba(255, 255, 255, 0.6)",
            shadowColor: owned ? card.color : "#1A1A1A",
            shadowOffset: { width: 0, height: owned ? 10 : 6 },
            shadowOpacity: owned ? 0.18 : 0.06,
            shadowRadius: owned ? 28 : 20,
            elevation: owned ? 8 : 4,
          }}
          contentStyle={{ padding: 0, overflow: "hidden" }}
        >
          {/* Bandeau illustration */}
          <View
            style={{
              height: 110,
              backgroundColor: `${card.color}12`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
              <CardPattern theme={card.theme} color={card.color} />
            </View>
            <View
              style={{
                position: "absolute",
                top: 16,
                left: 20,
                backgroundColor: "rgba(255, 255, 255, 0.85)",
                paddingHorizontal: 12,
                paddingVertical: 5,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: `${card.color}30`,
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

            {owned && (
              <View
                style={{
                  position: "absolute",
                  top: 16,
                  right: 20,
                  width: 28,
                  height: 28,
                  borderRadius: 10,
                  backgroundColor: card.color,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                  <Path d="M5 12l5 5 9-9" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </View>
            )}

            <Text
              style={{
                position: "absolute",
                bottom: 14,
                left: 20,
                fontFamily: "MerriweatherBold",
                fontSize: 32,
                color: card.color,
                opacity: 0.15,
              }}
            >
              {card.name}
            </Text>
          </View>

          {/* Contenu */}
          <View style={{ padding: 20 }}>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 24,
                color: ThemeTokens.colors.ink[900],
                marginBottom: 4,
              }}
            >
              {card.title}
            </Text>
            <Text
              style={{
                fontFamily: "InterMedium",
                fontSize: 12,
                color: card.color,
                marginBottom: 12,
              }}
            >
              {card.subtitle}
            </Text>
            <Text
              style={{
                fontFamily: "InterRegular",
                fontSize: 14,
                color: ThemeTokens.colors.ink[500],
                lineHeight: 21,
                marginBottom: 16,
              }}
            >
              {card.description}
            </Text>

            {card.quote && (
              <View
                style={{
                  backgroundColor: `${card.color}10`,
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 16,
                  borderLeftWidth: 3,
                  borderLeftColor: card.color,
                }}
              >
                <Text
                  style={{
                    fontFamily: "MerriweatherSemiBold",
                    fontSize: 16,
                    color: card.color,
                    fontStyle: "italic",
                  }}
                >
                  “{card.quote}”
                </Text>
              </View>
            )}

            {/* Déblocage */}
            {owned ? (
              <View
                style={{
                  backgroundColor: `${card.color}15`,
                  borderRadius: 16,
                  padding: 14,
                  borderWidth: 1,
                  borderColor: `${card.color}25`,
                }}
              >
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 12,
                    color: card.color,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    marginBottom: 4,
                  }}
                >
                  Débloqué
                </Text>
                <Text
                  style={{
                    fontFamily: "InterRegular",
                    fontSize: 13,
                    color: ThemeTokens.colors.ink[600],
                  }}
                >
                  {card.unlockedFeature} · {card.featureDescription}
                </Text>
              </View>
            ) : (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: canUnlock
                    ? `${card.color}12`
                    : ThemeTokens.colors.ink[50],
                  borderRadius: 16,
                  padding: 14,
                  borderWidth: 1,
                  borderColor: canUnlock ? `${card.color}25` : "transparent",
                }}
              >
                <View style={{ flex: 1, marginRight: 12 }}>
                  <Text
                    style={{
                      fontFamily: "InterSemiBold",
                      fontSize: 12,
                      color: canUnlock ? card.color : ThemeTokens.colors.ink[400],
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                      marginBottom: 2,
                    }}
                  >
                    Débloquer
                  </Text>
                  <Text
                    style={{
                      fontFamily: "InterRegular",
                      fontSize: 12,
                      color: ThemeTokens.colors.ink[500],
                    }}
                  >
                    {card.unlockedFeature}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: canUnlock
                      ? `${card.color}20`
                      : ThemeTokens.colors.ink[100],
                    paddingHorizontal: 12,
                    paddingVertical: 7,
                    borderRadius: 12,
                  }}
                >
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 3,
                      backgroundColor: canUnlock
                        ? ThemeTokens.colors.gold[500]
                        : ThemeTokens.colors.ink[400],
                      transform: [{ rotate: "45deg" }],
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      fontFamily: "InterSemiBold",
                      fontSize: 13,
                      color: canUnlock
                        ? ThemeTokens.colors.ink[900]
                        : ThemeTokens.colors.ink[500],
                    }}
                  >
                    {card.keyCost}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </GlassCard>
      </PressableScale>
    </Animated.View>
  );
}
