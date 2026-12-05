import React from "react";
import { View, ScrollView, Text, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from "react-native-reanimated";
import { useTokens } from "../../../components/design/useTokens";
import FallingJadeBackground from "../../../components/FallingJadeBackground";
import NeoCard from "../../../components/NeoCard";
import SectionHeader from "../../../components/design/SectionHeader";
import DailyQuiz from "../../../components/reflet/DailyQuiz";
import RefletDashboard from "../../../components/reflet/RefletDashboard";
import RefletQuestionnaire from "../../../components/reflet/RefletQuestionnaire";
import { useRefletStore } from "../../../store/refletStore";
import { useHabitStore } from "../../../store/habitStore";
import { useIntentionStore, DEFAULT_INTENTIONS } from "../../../store/intentionStore";
import { useRefletAutoSync } from "../../../hooks/useRefletAutoSync";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useRouter } from "expo-router";
import HelpTooltip from "../../../components/design/HelpTooltip";
import { useTutorialStore } from "../../../store/tutorialStore";

import { useSubscriptionStore } from "../../../store/subscriptionStore";
import PremiumPaywall from "../../../components/PremiumPaywall";

function HeaderTitle() {
  const { width } = useWindowDimensions();
  const ThemeTokens = useTokens();
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 16);

  React.useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withDelay(80, withSpring(1, { stiffness: 280, damping: 24 }));
    translateY.value = withDelay(80, withSpring(0, { stiffness: 280, damping: 24 }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={style}>
      <SectionHeader
        overline="Reflet"
        title="Votre miroir intérieur"
        subtitle="L'équilibre de votre jardin intérieur aujourd'hui."
      />
    </Animated.View>
  );
}

export default function RefletScreen() {
  const ThemeTokens = useTokens();
  useRefletAutoSync();
  const { hasCompletedOnboarding, recalibrateProfile, user } = useRefletStore();
  const { habits } = useHabitStore();
  const { selectedIntention, customIntentions } = useIntentionStore();
  const { isPremium } = useSubscriptionStore();
  const { hasSeenReflet, setHasSeenReflet, skipAllTutorials } = useTutorialStore();
  const router = useRouter();

  const hasPremiumAccess = isPremium || user?.isAdmin === true;

  const handleQuizComplete = () => {
    const intention = selectedIntention
      ? [...DEFAULT_INTENTIONS, ...customIntentions].find((i) => i.id === selectedIntention)
      : null;
    recalibrateProfile(habits, intention || null);
  };

  if (!hasPremiumAccess) {
    return (
      <View style={{ flex: 1, backgroundColor: ThemeTokens.colors.neo.surface }}>
        <FallingJadeBackground />
        <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
          <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
            <SectionHeader
              overline="Premium"
              title="Votre miroir intérieur"
              subtitle="Le Reflet est réservé aux membres premium."
            />
          </View>
          <PremiumPaywall />
        </SafeAreaView>
      </View>
    );
  }

  if (!hasCompletedOnboarding) {
    return (
      <View style={{ flex: 1, backgroundColor: ThemeTokens.colors.neo.surface }}>
        <FallingJadeBackground />
        <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
          <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
            <SectionHeader
              overline="Premier pas"
              title="Qui es-tu vraiment ?"
              subtitle="Quelques questions pour révéler ton miroir spirituel."
            />
          </View>
          <RefletQuestionnaire onComplete={() => useRefletStore.setState({ hasCompletedOnboarding: true })} />
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: ThemeTokens.colors.neo.surface }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 160, gap: 20 }}
          showsVerticalScrollIndicator={false}
        >
          <HeaderTitle />

          <RefletDashboard />
        </ScrollView>
        <HelpTooltip
          visible={hasCompletedOnboarding && !hasSeenReflet}
          title="Le Diagnostic de l'Âme"
          description="C'est le reflet de tes actions. Réponds à 3 courtes questions chaque jour pour mettre à jour ta balance d'énergie spirituelle et mentale."
          stepText="2/5"
          icon="star"
          colorTheme="rose"
          onNext={() => {
            setHasSeenReflet(true);
            router.push("/(tabs)/miftah" as any);
          }}
          onDismiss={skipAllTutorials}
        />
      </SafeAreaView>
    </View>
  );
}
