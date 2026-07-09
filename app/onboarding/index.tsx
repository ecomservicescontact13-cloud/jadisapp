import React, { useEffect, useState } from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "../../components/design/useTokens";
import NeoButton from "../../components/NeoButton";
import FallingJadeBackground from "../../components/FallingJadeBackground";
import JadeMascot from "../../components/JadeMascot";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const LETTERS = ["J", "a", "d", "i", "s"];

function JadeStone({
  size,
  targetY,
  onAnimationEnd,
}: {
  size: number;
  targetY: number;
  onAnimationEnd: () => void;
}) {
  const translateY = useSharedValue(-size * 2.5);
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withSequence(
      withTiming(targetY, { duration: 800, easing: Easing.bezier(0.25, 0.1, 0.25, 1) }),
      withTiming(targetY - 80, { duration: 300, easing: Easing.out(Easing.quad) }),
      withSpring(targetY, { stiffness: 300, damping: 12 }),
      withTiming(targetY - 40, { duration: 220, easing: Easing.out(Easing.quad) }),
      withSpring(targetY, { stiffness: 350, damping: 14 }),
      withTiming(targetY - 15, { duration: 160, easing: Easing.out(Easing.quad) }),
      withSpring(targetY, { stiffness: 400, damping: 16 })
    );

    scale.value = withSequence(
      withTiming(1.15, { duration: 100 }),
      withTiming(0.95, { duration: 120 }),
      withTiming(1, { duration: 150 })
    );

    rotate.value = withSequence(
      withTiming(-15, { duration: 600 }),
      withTiming(10, { duration: 400 }),
      withTiming(0, { duration: 400 })
    );

    const timer = setTimeout(() => {
      onAnimationEnd();
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: -size / 2 },
      { translateY: translateY.value },
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          width: size,
          height: size,
          position: "absolute",
          top: 0,
          left: "50%",
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      <JadeMascot size={size} interactive={false} animate={false} />
    </Animated.View>
  );
}

function AnimatedLetter({
  letter,
  index,
  visible,
}: {
  letter: string;
  index: number;
  visible: boolean;
}) {
  const ThemeTokens = useTokens();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(16);

  useEffect(() => {
    if (visible) {
      opacity.value = withDelay(
        index * 120,
        withTiming(1, { duration: 500, easing: Easing.out(Easing.quad) })
      );
      translateY.value = withDelay(
        index * 120,
        withSpring(0, { stiffness: 300, damping: 20 })
      );
    }
  }, [visible]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.Text
      style={[
        {
          fontFamily: "MerriweatherBold",
          fontSize: 60,
          color: ThemeTokens.colors.gold[600],
          lineHeight: 70,
          letterSpacing: 4,
          textShadowColor: "rgba(1, 45, 29, 0.2)",
          textShadowOffset: { width: 2, height: 2 },
          textShadowRadius: 6,
        },
        style,
      ]}
    >
      {letter}
    </Animated.Text>
  );
}

function AnimatedLogo({ visible }: { visible: boolean }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
      {LETTERS.map((letter, index) => (
        <AnimatedLetter key={index} letter={letter} index={index} visible={visible} />
      ))}
    </View>
  );
}

export default function OnboardingLaunchScreen() {
  const ThemeTokens = useTokens();
  const router = useRouter();
  const { height: rawHeight, width: rawWidth } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const [showLogo, setShowLogo] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  // Fallback dimensions prevent a 0-sized stone during SSR / first frame.
  const width = rawWidth || 390;
  const height = rawHeight || 844;

  const stoneSize = Math.min(120, width * 0.32);
  const targetY = height * 0.22;

  useEffect(() => {
    if (reducedMotion) {
      setShowLogo(true);
      setShowButtons(true);
    }
  }, [reducedMotion]);

  const handleAnimationEnd = () => {
    setShowLogo(true);
    setTimeout(() => setShowButtons(true), 700);
  };

  return (
    <View style={{ flex: 1, backgroundColor: ThemeTokens.surfaces.bg }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <View style={{ flex: 1, alignItems: "center", paddingHorizontal: 24 }}>
          <View
            style={{
              flex: 1,
              alignItems: "center",
              width: "100%",
              paddingTop: targetY + stoneSize + 40,
            }}
          >
            <JadeStone
              size={stoneSize}
              targetY={targetY}
              onAnimationEnd={handleAnimationEnd}
            />

            <View style={{ alignItems: "center" }}>
              <AnimatedLogo visible={showLogo} />

              <Text
                style={{
                  fontFamily: "Inter",
                  fontSize: 15,
                  color: ThemeTokens.text.muted,
                  textAlign: "center",
                  marginTop: 12,
                  opacity: showButtons ? 1 : 0,
                }}
              >
                Ton miroir spirituel, chaque jour.
              </Text>
            </View>
          </View>

          {showButtons && (
            <View style={{ width: "100%", gap: 12, paddingBottom: 32 }}>
              <NeoButton
                variant="primary"
                size="lg"
                onPress={() => router.push("/onboarding/login" as any)}
              >
                Se connecter
              </NeoButton>
              <NeoButton
                variant="secondary"
                size="lg"
                onPress={() => router.push("/onboarding/questionnaire" as any)}
              >
                Répondre au questionnaire
              </NeoButton>
            </View>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}
