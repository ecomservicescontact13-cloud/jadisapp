import React, { useState, useCallback, useMemo } from "react";
import { View, ScrollView, RefreshControl, Text, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useTokens } from "../../components/design/useTokens";
import PressableScale from "../../components/PressableScale";
import { usePrayerTimes } from "../../hooks/usePrayerTimes";
import FallingJadeBackground from "../../components/FallingJadeBackground";
import FractalCard from "../../components/FractalCard";
import PrayerGrid from "../../components/PrayerGrid";
import IntentionCard from "../../components/IntentionCard";
import HabitTracker from "../../components/HabitTracker";
import NeoCard from "../../components/NeoCard";
import JadeIcon from "../../components/JadeIcon";
import SkeletonCard from "../../components/design/SkeletonCard";
import DhikrCounter from "../../components/DhikrCounter";
import AlarmFajr from "../../components/AlarmFajr";
import FocusColere from "../../components/FocusColere";
import RituelSoir from "../../components/RituelSoir";
import { useHabitStore } from "../../store/habitStore";
import { useIntentionStore } from "../../store/intentionStore";
import { usePrayerStore } from "../../store/prayerStore";
import { useRefletAutoSync } from "../../hooks/useRefletAutoSync";
import { useRefletStore } from "../../store/refletStore";
import { useCardsStore } from "../../store/cardsStore";
import HelpTooltip from "../../components/design/HelpTooltip";
import { useTutorialStore } from "../../store/tutorialStore";

const FRACTALS = [
  {
    title: "Aujourd'hui, bois un verre d'eau en conscience.",
    subtitle:
      "Le Prophète ﷺ nous a enseigné que chaque geste conscient est une porte vers la sakina.",
    source: "Hadith rapporté par Muslim",
  },
  {
    title: "Aujourd'hui, dis un mot doux à quelqu'un avant midi.",
    subtitle: "La douceur dans la parole adoucit les cœurs et rapproche les âmes.",
    source: "Rappel spirituel",
  },
  {
    title: "Aujourd'hui, fais trois respirations avant de répondre.",
    subtitle: "Un instant de pause entre le stimulus et la réponse, c'est la maîtrise de soi.",
    source: "Pratique mindful",
  },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Salam";
  if (hour < 18) return "Bonjour";
  return "Bonsoir";
}

function formatDate() {
  return new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

export default function AujourdhuiScreen() {
  const Tokens = useTokens();
  const router = useRouter();
  const { width } = useWindowDimensions();
  useRefletAutoSync();
  const { prayerTimes, refresh, isLoading } = usePrayerTimes();
  const [refreshing, setRefreshing] = useState(false);
  const [fractalCompleted, setFractalCompleted] = useState(false);
  const { habits } = useHabitStore();
  const { ownedCards } = useCardsStore();
  const { showFajrAlarm, showDhikrCounter, showFocusColere, showRituelSoir } = useRefletStore();
  const { hasSeenToday, setHasSeenToday, skipAllTutorials } = useTutorialStore();

  const fractal = FRACTALS[new Date().getDate() % FRACTALS.length];
  const greeting = getGreeting();
  const quranPages = habits.find((h) => h.name.toLowerCase().includes("coran"))?.completedToday || 0;
  
  const hasIbrahim = ownedCards.includes("ibrahim");
  const hasBilal = ownedCards.includes("bilal");

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    refresh();
    setTimeout(() => setRefreshing(false), 1000);
  }, [refresh]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
        <FallingJadeBackground />
        <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20, paddingBottom: 160, gap: 24 }}
            showsVerticalScrollIndicator={false}
          >
            <SkeletonCard height={72} />
            <SkeletonCard height={240} />
            <SkeletonCard height={180} />
            <SkeletonCard height={220} />
            <SkeletonCard height={160} />
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 160, gap: 32 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Tokens.colors.neo.primary}
            />
          }
          showsVerticalScrollIndicator={false}
        >
          <View>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                letterSpacing: 1.5,
                color: Tokens.text.muted,
                textTransform: "uppercase",
                marginBottom: Tokens.spacing[2],
              }}
            >
              {formatDate()}
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: width < 360 ? 28 : 32,
                color: Tokens.text.primary,
              }}
            >
              {greeting}
            </Text>
          </View>

          {/* Cards Boutique Shortcut */}
          <PressableScale
            onPress={() => router.push("/(tabs)/miftah/boutique" as any)}
            scale={0.98}
          >
            <NeoCard variant="gold" shadow="gold" shadowSize="sm" contentStyle={{ paddingHorizontal: 16, paddingVertical: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 16, color: Tokens.colors.neo.primary }}>
                  La Boutique Sacrée ✦
                </Text>
                <Text style={{ fontFamily: "InterRegular", fontSize: 12, color: Tokens.colors.gold[800] }}>
                  Débloquez de nouveaux rituels et outils (Dhikr, Respiration, Sons...)
                </Text>
              </View>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: "rgba(255,255,255,0.4)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <JadeIcon variant="key" size={16} color={Tokens.colors.neo.primary} />
              </View>
            </NeoCard>
          </PressableScale>

          <View style={{ gap: Tokens.spacing[5] }}>
            <FractalCard
              title={fractal.title}
              subtitle={fractal.subtitle}
              source={fractal.source}
              completed={fractalCompleted}
              onComplete={() => setFractalCompleted(true)}
            />

            {prayerTimes.length > 0 && <PrayerGrid prayers={prayerTimes} />}

            <View style={{ gap: Tokens.spacing[4] }}>
              <View>
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 12,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: Tokens.colors.gold[600],
                    marginBottom: Tokens.spacing[2],
                  }}
                >
                  Niyyah
                </Text>
                <Text
                  style={{
                    fontFamily: "MerriweatherSemiBold",
                    fontSize: 26,
                    color: Tokens.text.primary,
                  }}
                >
                  Intention du jour
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter",
                    fontSize: 14,
                    color: Tokens.text.muted,
                    marginTop: Tokens.spacing[1],
                    lineHeight: 20,
                  }}
                >
                  Choisis une direction pour guider tes actions aujourd'hui.
                </Text>
              </View>
              <IntentionCard />
            </View>

            <View style={{ gap: Tokens.spacing[4] }}>
              <View>
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 12,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    color: Tokens.colors.gold[600],
                    marginBottom: Tokens.spacing[2],
                  }}
                >
                  Rituel
                </Text>
                <Text
                  style={{
                    fontFamily: "MerriweatherSemiBold",
                    fontSize: 26,
                    color: Tokens.text.primary,
                  }}
                >
                  Petites habitudes
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter",
                    fontSize: 14,
                    color: Tokens.text.muted,
                    marginTop: Tokens.spacing[1],
                    lineHeight: 20,
                  }}
                >
                  Coche chaque geste, même minuscule.
                </Text>
              </View>
              <HabitTracker />
            </View>

            {showFajrAlarm && (
              <View style={{ gap: Tokens.spacing[4], marginTop: 16 }}>
                <AlarmFajr />
              </View>
            )}

            {showDhikrCounter && (
              <View style={{ gap: Tokens.spacing[4], marginTop: 16 }}>
                <DhikrCounter />
              </View>
            )}

            {showFocusColere && (
              <View style={{ gap: Tokens.spacing[4], marginTop: 16 }}>
                <FocusColere />
              </View>
            )}

            {showRituelSoir && (
              <View style={{ gap: Tokens.spacing[4], marginTop: 16 }}>
                <RituelSoir />
              </View>
            )}
          </View>

          <View style={{ flexDirection: "row", gap: 12, marginTop: 8 }}>
            <PressableScale
              onPress={() => {
                alert("Commencez votre lecture quotidienne du Coran dans le tracker de rituels ci-dessous !");
              }}
              scale={0.97}
              style={{ flex: 1 }}
            >
              <NeoCard variant="green" shadow="jade">
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: Tokens.colors.neo.primary,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <JadeIcon variant="bookOpen" size={22} color={Tokens.colors.white} />
                  </View>
                  <View>
                    <Text
                      style={{
                        fontFamily: "InterSemiBold",
                        fontSize: 12,
                        letterSpacing: 0.8,
                        color: Tokens.colors.neo.primary,
                        textTransform: "uppercase",
                      }}
                    >
                      Lecture
                    </Text>
                    <Text
                      style={{
                        fontFamily: "InterBold",
                        fontSize: 16,
                        color: Tokens.colors.neo.primary,
                      }}
                    >
                      {quranPages} pages
                    </Text>
                  </View>
                </View>
              </NeoCard>
            </PressableScale>

            <PressableScale
              onPress={() => router.push("/(tabs)/miftah" as any)}
              scale={0.97}
              style={{ flex: 1 }}
            >
              <NeoCard variant="soft" shadow="jade">
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: Tokens.colors.neo.secondary,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <JadeIcon variant="miftah" size={22} color={Tokens.colors.white} />
                  </View>
                  <View>
                    <Text
                      style={{
                        fontFamily: "InterSemiBold",
                        fontSize: 12,
                        letterSpacing: 0.8,
                        color: Tokens.colors.neo.secondary,
                        textTransform: "uppercase",
                      }}
                    >
                      Miftah
                    </Text>
                    <Text
                      style={{
                        fontFamily: "InterBold",
                        fontSize: 16,
                        color: Tokens.colors.neo.secondary,
                      }}
                    >
                      Serein
                    </Text>
                  </View>
                </View>
              </NeoCard>
            </PressableScale>
          </View>
        </ScrollView>
        <HelpTooltip
          visible={!hasSeenToday}
          title="Ton rituel quotidien"
          description="Bienvenue sur Jadis ! C'est ici que tu suis tes prières quotidiennes, tes habitudes personnalisées (que tu crées toi-même) et ta Niyyah (intention du jour)."
          stepText="1/5"
          icon="prayer"
          colorTheme="jade"
          onNext={() => {
            setHasSeenToday(true);
            router.push("/(tabs)/reflet" as any);
          }}
          onDismiss={skipAllTutorials}
        />
      </SafeAreaView>
    </View>
  );
}
