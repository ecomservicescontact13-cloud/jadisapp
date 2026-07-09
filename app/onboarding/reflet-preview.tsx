import React from "react";
import { View, Text, ScrollView, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "../../components/design/useTokens";
import FallingJadeBackground from "../../components/FallingJadeBackground";
import NeoButton from "../../components/NeoButton";
import RadarChart from "../../components/reflet/RadarChart";
import ScoreRing from "../../components/reflet/ScoreRing";
import JadeIcon from "../../components/JadeIcon";
import { useRefletStore, DOMAIN_LABELS } from "../../store/refletStore";

export default function RefletPreviewScreen() {
  const Tokens = useTokens();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { profile, getDailyScore, getTodayFocus, exploreWithoutAccount } = useRefletStore();

  if (!profile) {
    return (
      <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontFamily: "Inter", color: Tokens.colors.neo.outline }}>
          Chargement de ton reflet…
        </Text>
      </View>
    );
  }

  const score = getDailyScore();
  const focus = getTodayFocus();
  const radarSize = Math.min(width - 48, 320);

  return (
    <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 24, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ alignItems: "center", marginBottom: 24 }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 10,
                letterSpacing: 1.5,
                color: Tokens.colors.gold[600],
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Voici ton reflet
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: width < 360 ? 28 : 34,
                color: Tokens.colors.neo.primary,
                textAlign: "center",
              }}
            >
              {profile.archetype}
            </Text>
            <Text
              style={{
                fontFamily: "Inter",
                fontSize: 14,
                color: Tokens.colors.neo.outline,
                textAlign: "center",
                marginTop: 6,
                lineHeight: 21,
              }}
            >
              Ce profil est unique. Il évoluera chaque jour avec tes actions.
            </Text>
          </View>

          <View
            style={{
              backgroundColor: Tokens.surfaces.card,
              borderRadius: 32,
              padding: 24,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: "rgba(247,244,236,0.10)",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 16 },
              shadowOpacity: 0.16,
              shadowRadius: 32,
              elevation: 8,
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
            }}
          >
            <ScoreRing score={score} size={150} strokeWidth={12} />
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 14, color: Tokens.text.muted, textAlign: "center" }}>
              Indice initial de votre harmonie spirituelle
            </Text>
          </View>

          <View style={{ gap: 12, marginBottom: 24 }}>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 22,
                color: Tokens.colors.neo.primary,
              }}
            >
              Ce qui te caractérise
            </Text>
            {profile.weaknesses.map((domain) => (
              <View
                key={domain}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "rgba(255,255,255,0.7)",
                  padding: 14,
                  borderRadius: Tokens.radii.lg,
                  borderWidth: 1.5,
                  borderColor: "rgba(1,45,29,0.10)",
                }}
              >
                <Text
                  style={{
                    fontFamily: "InterMedium",
                    fontSize: 14,
                    color: Tokens.colors.neo.primary,
                  }}
                >
                  {DOMAIN_LABELS[domain]}
                </Text>
                <Text
                  style={{
                    fontFamily: "InterBold",
                    fontSize: 13,
                    color: Tokens.colors.rose[700],
                  }}
                >
                  {profile.scores[domain]} / 9
                </Text>
              </View>
            ))}
          </View>

          {focus && (
            <View
              style={{
                backgroundColor: Tokens.colors.neo.gold,
                borderRadius: Tokens.radii.xl,
                padding: 18,
                marginBottom: 24,
                borderWidth: 2,
                borderColor: Tokens.colors.neo.primary,
                ...Tokens.shadows.neoJade,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <JadeIcon variant="reflet" size={20} color={Tokens.colors.neo.primary} />
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 11,
                    letterSpacing: 0.8,
                    color: Tokens.colors.neo.primary,
                    textTransform: "uppercase",
                  }}
                >
                  Premier pas recommandé
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 15,
                  color: Tokens.colors.neo.primary,
                  lineHeight: 22,
                }}
              >
                {profile.advice[0]}
              </Text>
            </View>
          )}

          <View style={{ gap: 12 }}>
            <NeoButton
              variant="primary"
              size="lg"
              onPress={() => router.push("/onboarding/login" as any)}
            >
              Créer mon compte
            </NeoButton>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
