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
import { useTokens } from "../../../components/design/useTokens";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import JadeIcon from "../../../components/JadeIcon";
import PressableScale from "../../../components/PressableScale";
import MiftahTreasureBackground from "../../../components/miftah/MiftahTreasureBackground";
import TreasureMapPath from "../../../components/miftah/TreasureMapPath";
import {
  useMiftahStore,
  LESSONS,
} from "../../../store/miftahStore";
import { useRefletStore } from "../../../store/refletStore";
import HelpTooltip from "../../../components/design/HelpTooltip";
import { useTutorialStore } from "../../../store/tutorialStore";

function Header({ keysBalance, onKeysPress }: { keysBalance: number; onKeysPress: () => void }) {
  const ThemeTokens = useTokens();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderBottomWidth: 2,
        borderBottomColor: "#012D1D",
        backgroundColor: "rgba(255, 248, 245, 0.92)",
        shadowColor: "#2D6A4F",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View
          style={{
            width: 42,
            height: 42,
            borderRadius: 21,
            borderWidth: 2,
            borderColor: "#012D1D",
            overflow: "hidden",
            backgroundColor: "#F7F4EC",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#2D6A4F",
            shadowOffset: { width: 2, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 0,
          }}
        >
          <JadeIcon variant="profil" size={24} color={ThemeTokens.colors.ink[500]} />
        </View>
        <Text
          style={{
            fontFamily: "MerriweatherBold",
            fontSize: 30,
            color: "#012D1D",
          }}
        >
          Miftah
        </Text>
      </View>

      <PressableScale
        onPress={onKeysPress}
        scale={0.96}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          backgroundColor: "#FFDF96",
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 20,
          borderWidth: 2,
          borderColor: "#012D1D",
          shadowColor: "#2D6A4F",
          shadowOffset: { width: 3, height: 3 },
          shadowOpacity: 1,
          shadowRadius: 0,
        }}
      >
        <JadeIcon variant="key" size={18} color="#B0802A" />
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 12,
            color: "#012D1D",
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {keysBalance} Clefs
        </Text>
      </PressableScale>
    </View>
  );
}

function GardenBanner({ onPress }: { onPress: () => void }) {
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 16);

  React.useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withDelay(200, withSpring(1, { stiffness: 280, damping: 24 }));
    translateY.value = withDelay(200, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ paddingHorizontal: 20, marginBottom: 24 }, style]}>
      <PressableScale
        onPress={onPress}
        scale={0.97}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 14,
          backgroundColor: "#E8F5E9",
          borderWidth: 2,
          borderColor: "#012D1D",
          borderRadius: 20,
          paddingHorizontal: 18,
          paddingVertical: 16,
          shadowColor: "#2D6A4F",
          shadowOffset: { width: 3, height: 3 },
          shadowOpacity: 0.2,
          shadowRadius: 0,
        }}
      >
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: "#F7F4EC",
            borderWidth: 2,
            borderColor: "#012D1D",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <JadeIcon variant="jardin" size={26} color={ThemeTokens.colors.ink[500]} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 14,
              color: "#012D1D",
              marginBottom: 2,
            }}
          >
            Votre Jardin
          </Text>
          <Text
            style={{
              fontFamily: "InterRegular",
              fontSize: 12,
              color: "rgba(27, 67, 50, 0.8)",
            }}
          >
            Contemplez les fruits de vos leçons.
          </Text>
        </View>
        <JadeIcon variant="arrow" size={20} color="#012D1D" />
      </PressableScale>
    </Animated.View>
  );
}

function TitleSection() {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 20);

  React.useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withDelay(100, withSpring(1, { stiffness: 280, damping: 24 }));
    translateY.value = withDelay(100, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ alignItems: "center", paddingHorizontal: 20, marginBottom: 24 }, style]}>
      <Text
        style={{
          fontFamily: "InterSemiBold",
          fontSize: 12,
          color: "#1B4332",
          textTransform: "uppercase",
          letterSpacing: 1.5,
          marginBottom: 6,
        }}
      >
        Votre voyage spirituel
      </Text>
      <Text
        style={{
          fontFamily: "InterRegular",
          fontSize: 14,
          color: "rgba(27, 67, 50, 0.7)",
          textAlign: "center",
          lineHeight: 22,
        }}
      >
        Déverrouillez les sagesses ancestrales pas à pas.
      </Text>
    </Animated.View>
  );
}

import { useSubscriptionStore } from "../../../store/subscriptionStore";
import PremiumPaywall from "../../../components/PremiumPaywall";

export default function MiftahScreen() {
  const router = useRouter();
  const keysBalance = useMiftahStore((s) => s.keysBalance);
  const progress = useMiftahStore((s) => s.progress);
  const getLessonStatus = useMiftahStore((s) => s.getLessonStatus);
  const { user } = useRefletStore();
  const { isPremium } = useSubscriptionStore();
  const { hasSeenMiftah, setHasSeenMiftah, skipAllTutorials } = useTutorialStore();

  const hasPremiumAccess = isPremium || user?.isAdmin === true;

  const currentIndex = React.useMemo(() => {
    for (let i = 0; i < LESSONS.length; i++) {
      const status = getLessonStatus(LESSONS[i].id);
      if (status !== "completed") return i;
    }
    return LESSONS.length;
  }, [progress, getLessonStatus]);

  const handleLessonPress = (lessonId: string, locked: boolean) => {
    if (locked) return;
    router.push(`/(tabs)/miftah/lesson/${lessonId}` as any);
  };

  if (!hasPremiumAccess) {
    return (
      <View style={{ flex: 1, backgroundColor: "#FFF8F5" }}>
        <MiftahTreasureBackground>
          <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1 }}>
            <Header keysBalance={keysBalance} onKeysPress={() => {}} />
            <PremiumPaywall />
          </SafeAreaView>
        </MiftahTreasureBackground>
      </View>
    );
  }

  return (
    <MiftahTreasureBackground>
      <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1 }}>
        <Header keysBalance={keysBalance} onKeysPress={() => router.push("/(tabs)/miftah/boutique" as any)} />
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 140 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingTop: 24 }}>
            <TitleSection />
            <GardenBanner onPress={() => router.push("/(tabs)/miftah/jardin" as any)} />
            <TreasureMapPath
              lessons={LESSONS}
              currentIndex={currentIndex}
              getLessonStatus={getLessonStatus}
              onLessonPress={handleLessonPress}
            />
          </View>
        </ScrollView>
        <HelpTooltip
          visible={hasPremiumAccess && !hasSeenMiftah}
          title="Miftah : La Clef de la Sagesse"
          description="C'est ta carte au trésor spirituel. Termine chaque mini-leçon (psychologie et islam) pour débloquer des graines et des clés. Tu pourras acheter des cartes spéciales dans la Boutique !"
          stepText="3/5"
          icon="key"
          colorTheme="gold"
          onNext={() => {
            setHasSeenMiftah(true);
            router.push("/(tabs)/miftah/jardin" as any);
          }}
          onDismiss={skipAllTutorials}
        />
      </SafeAreaView>
    </MiftahTreasureBackground>
  );
}
