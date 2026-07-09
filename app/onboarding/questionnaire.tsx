import React from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "../../components/design/useTokens";
import FallingJadeBackground from "../../components/FallingJadeBackground";
import SectionHeader from "../../components/design/SectionHeader";
import RefletQuestionnaire from "../../components/reflet/RefletQuestionnaire";

export default function OnboardingQuestionnaireScreen() {
  const Tokens = useTokens();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
          <SectionHeader
            overline="Bienvenue"
            title="Crée ton reflet"
            subtitle="Quelques questions pour révéler ton miroir spirituel et personnaliser ton parcours."
          />
        </View>
        <RefletQuestionnaire onComplete={() => router.replace("/onboarding/reflet-preview" as any)} />
      </SafeAreaView>
    </View>
  );
}
