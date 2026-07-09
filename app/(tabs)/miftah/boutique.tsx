import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { useTokens } from "../../../components/design/useTokens";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import PressableScale from "../../../components/PressableScale";
import GlassCard from "../../../components/GlassCard";
import FallingJadeBackground from "../../../components/FallingJadeBackground";
import JadisCardCollection from "../../../components/miftah/JadisCardCollection";
import KeyBalance from "../../../components/miftah/KeyBalance";
import { useCardsStore } from "../../../store/cardsStore";
import { useMiftahStore } from "../../../store/miftahStore";

function BackIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M5 12L12 19M5 12L12 5"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function BoutiqueScreen() {
  const router = useRouter();
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const keysBalance = useMiftahStore((s) => s.keysBalance);
  const ownedCards = useCardsStore((s) => s.ownedCards);

  const headerOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const headerY = useSharedValue(reducedMotion ? 0 : 16);

  React.useEffect(() => {
    if (reducedMotion) return;
    headerOpacity.value = withDelay(100, withSpring(1, { stiffness: 280, damping: 24 }));
    headerY.value = withDelay(100, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerY.value }],
  }));

  const ownedCount = ownedCards.length;
  const totalCount = 5;

  return (
    <View style={{ flex: 1 }}>
      <FallingJadeBackground />

      <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            paddingVertical: 14,
          }}
        >
          <PressableScale onPress={() => router.back()} scale={0.92}>
            <GlassCard style={{ borderRadius: 16, borderWidth: 0 }} contentStyle={{ padding: 10 }} shimmer={false}>
              <BackIcon color={ThemeTokens.colors.ink[600]} />
            </GlassCard>
          </PressableScale>

          <KeyBalance balance={keysBalance} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={[{ marginBottom: 28 }, headerStyle]}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 11,
                letterSpacing: 1.5,
                color: ThemeTokens.colors.gold[600],
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              Collection
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 34,
                color: ThemeTokens.text.onLight,
                marginBottom: 8,
              }}
            >
              Le Coffret
            </Text>
            <Text
              style={{
                fontFamily: "InterRegular",
                fontSize: 15,
                color: ThemeTokens.text.muted,
                lineHeight: 22,
              }}
            >
              Dépense tes clés pour débloquer les figures et événements qui façonnent la foi.
            </Text>

            <View
              style={{
                marginTop: 16,
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                alignSelf: "flex-start",
                backgroundColor: "rgba(1,45,29,0.06)",
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 14,
              }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 13,
                  color: ThemeTokens.text.secondary,
                }}
              >
                {ownedCount}/{totalCount}
              </Text>
              <Text
                style={{
                  fontFamily: "InterRegular",
                  fontSize: 13,
                  color: ThemeTokens.text.muted,
                }}
              >
                cartes débloquées
              </Text>
            </View>
          </Animated.View>

          <JadisCardCollection showHeader={false} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
