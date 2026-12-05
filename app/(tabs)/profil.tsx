import React, { useState } from "react";
import { View, Text, ScrollView, useWindowDimensions, Switch, Pressable, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import FallingJadeBackground from "../../components/FallingJadeBackground";
import NeoCard from "../../components/NeoCard";
import ProgressHeader from "../../components/design/ProgressHeader";
import JadeIcon from "../../components/JadeIcon";
import { useThemeStore } from "../../store/themeStore";
import { useTokens } from "../../components/design/useTokens";
import { useHabitStore } from "../../store/habitStore";
import { useIntentionStore } from "../../store/intentionStore";
import { useRefletStore } from "../../store/refletStore";
import { useCardsStore } from "../../store/cardsStore";
import { useSubscriptionStore } from "../../store/subscriptionStore";
import { useTutorialStore } from "../../store/tutorialStore";
import PremiumPaywall from "../../components/PremiumPaywall";
import NeoButton from "../../components/NeoButton";
import PressableScale from "../../components/PressableScale";

function getSpiritualGrade(streak: number, refletScore: number | null): string {
  const score = refletScore ?? 0;
  if (streak >= 30 || score >= 85) return "Âme sereine";
  if (streak >= 14 || score >= 65) return "Cœur en paix";
  if (streak >= 7 || score >= 45) return "Semeur de lumière";
  if (streak >= 3 || score >= 25) return "Chercheur dévoué";
  return "Voyageur en chemin";
}

export default function ProfilScreen() {
  const Tokens = useTokens();
  const router = useRouter();
  const { width } = useWindowDimensions();
  
  const [paywallVisible, setPaywallVisible] = useState(false);
  const { isPremium } = useSubscriptionStore();
  const { isDark, toggleTheme } = useThemeStore();
  const { habits } = useHabitStore();
  const { selectedIntention, customIntentions } = useIntentionStore();
  const {
    hasCompletedOnboarding,
    getDailyScore,
    profileHistory,
    user,
    logout,
    showFajrAlarm,
    showDhikrCounter,
    showFocusColere,
    showRituelSoir,
    toggleSectionVisibility,
  } = useRefletStore();
  const { hasCard, selectedTheme, setSelectedTheme } = useCardsStore();
  const { resetTutorials } = useTutorialStore();

  const refletScore = hasCompletedOnboarding ? getDailyScore() : null;
  const streak = Math.max(0, ...habits.map((h) => h.streak));
  const intentionsCount = (selectedIntention ? 1 : 0) + customIntentions.length;
  const grade = user?.isAdmin ? "Guide de l'Oumma (Admin)" : getSpiritualGrade(streak, refletScore);

  const sinceDate = React.useMemo(() => {
    if (profileHistory.length > 0) {
      const first = profileHistory.slice().sort((a, b) => a.date.localeCompare(b.date))[0];
      const [year, month, day] = first.date.split("-").map(Number);
      const d = new Date(year, month - 1, day);
      return `Cheminant depuis le ${d.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })}`;
    }
    return "Cheminant depuis le début";
  }, [profileHistory]);

  const handleLogout = () => {
    logout();
    router.replace("/onboarding" as any);
  };

  const themesList = [
    { id: "matcha", name: "Jardin de Jade", desc: "La pureté originelle de la pierre de Jade.", key: "default", unlocked: true },
    { id: "palace", name: "Ambiance Palais", desc: "Or et émeraude majestueux.", key: "yussuf", unlocked: hasCard("yussuf") },
    { id: "desert", name: "Ambiance Désert", desc: "Dunes dorées sous la lune.", key: "hijra", unlocked: hasCard("hijra") },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: Tokens.surfaces.bg }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 160, gap: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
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
                  Profil
                </Text>
                <Text
                  style={{
                    fontFamily: "MerriweatherSemiBold",
                    fontSize: width < 360 ? 26 : 30,
                    color: Tokens.text.primary,
                  }}
                >
                  Qalb
                </Text>
              </View>
              {user?.isAdmin && (
                <View
                  style={{
                    backgroundColor: Tokens.colors.neo.gold,
                    borderWidth: 2,
                    borderColor: Tokens.colors.neo.primary,
                    borderRadius: Tokens.radii.full,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    ...Tokens.shadows.neoGold,
                  }}
                >
                  <Text style={{ fontFamily: "InterBold", fontSize: 11, color: Tokens.colors.neo.primary }}>
                    ADMIN
                  </Text>
                </View>
              )}
            </View>
            <Text
              style={{
                fontFamily: "Inter",
                fontSize: 14,
                color: Tokens.text.muted,
                marginTop: Tokens.spacing[1],
                lineHeight: 20,
              }}
            >
              Votre espace personnel, réglages et rituels.
            </Text>
          </View>

          <ProgressHeader
            name={user?.name || "Voyageur"}
            grade={grade}
            sinceDate={sinceDate}
            streak={streak}
            intentionsCount={intentionsCount}
            refletScore={refletScore}
          />

          {/* Cards Boutique Shortcut */}
          <PressableScale
            onPress={() => router.push("/(tabs)/miftah/boutique" as any)}
            scale={0.98}
          >
            <NeoCard variant="gold" shadow="gold" shadowSize="sm" contentStyle={{ padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12, flex: 1 }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.3)", alignItems: "center", justifyContent: "center" }}>
                  <JadeIcon variant="miftah" size={20} color={Tokens.colors.neo.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 15, color: Tokens.colors.neo.primary }}>
                    Boutique des Cartes
                  </Text>
                  <Text style={{ fontFamily: "InterRegular", fontSize: 11, color: Tokens.colors.gold[800] }}>
                    Débloquez de nouveaux rituels et outils
                  </Text>
                </View>
              </View>
              <JadeIcon variant="arrow" size={16} color={Tokens.colors.neo.primary} />
            </NeoCard>
          </PressableScale>

          <View style={{ gap: Tokens.spacing[3] }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: Tokens.colors.gold[600],
              }}
            >
              Apparence
            </Text>
            <NeoCard variant="soft" shadow="jade" shadowSize="sm">
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingVertical: Tokens.spacing[3],
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 14,
                      backgroundColor: Tokens.colors.neo.greenPale,
                      alignItems: "center",
                      justifyContent: "center",
                      borderWidth: 2,
                      borderColor: Tokens.colors.neo.primary,
                    }}
                  >
                    <JadeIcon variant="moon" size={20} color={Tokens.colors.neo.primary} />
                  </View>
                  <Text
                    style={{
                      fontFamily: "InterSemiBold",
                      fontSize: 14,
                      color: Tokens.text.primary,
                    }}
                  >
                    Mode sombre
                  </Text>
                </View>
                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{ false: "rgba(1,45,29,0.15)", true: Tokens.colors.neo.primary }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </NeoCard>
          </View>

          <View style={{ gap: Tokens.spacing[3] }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: Tokens.colors.gold[600],
              }}
            >
              Ambiance de fond
            </Text>
            <View style={{ gap: 12 }}>
              {themesList.map((theme) => {
                const isActive = selectedTheme === theme.id || (!selectedTheme && theme.id === "matcha");
                return (
                  <Pressable
                    key={theme.id}
                    onPress={() => {
                      if (theme.unlocked) {
                        setSelectedTheme(theme.id);
                      }
                    }}
                    style={({ pressed }) => ({
                      padding: 16,
                      borderRadius: Tokens.radii.lg,
                      borderWidth: isActive ? 2 : 1.5,
                      borderColor: isActive ? Tokens.colors.neo.primary : "rgba(1,45,29,0.1)",
                      backgroundColor: isActive
                        ? "rgba(255, 255, 255, 0.9)"
                        : "rgba(255, 255, 255, 0.6)",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      opacity: pressed ? 0.9 : 1,
                    })}
                  >
                    <View style={{ flex: 1, marginRight: 12 }}>
                      <Text
                        style={{
                          fontFamily: "InterSemiBold",
                          fontSize: 15,
                          color: Tokens.colors.neo.primary,
                        }}
                      >
                        {theme.name}
                      </Text>
                      <Text
                        style={{
                          fontFamily: "Inter",
                          fontSize: 12,
                          color: Tokens.text.muted,
                          marginTop: 2,
                        }}
                      >
                        {theme.desc}
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                      {!theme.unlocked && (
                        <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, backgroundColor: "rgba(155,35,53,0.1)", flexDirection: "row", alignItems: "center", gap: 4 }}>
                          <JadeIcon variant="lock" size={12} color={Tokens.colors.rose[700]} />
                          <Text style={{ fontFamily: "InterMedium", fontSize: 11, color: Tokens.colors.rose[700] }}>
                            Boutique
                          </Text>
                        </View>
                      )}
                      {theme.unlocked && isActive && (
                        <JadeIcon variant="checkCircle" size={20} color={Tokens.colors.neo.primary} />
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={{ gap: Tokens.spacing[3] }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: Tokens.colors.gold[600],
              }}
            >
              Gestion de l'accueil
            </Text>
            <NeoCard variant="soft" shadow="jade" shadowSize="sm">
              <View style={{ gap: 12 }}>
                {[
                  { key: "fajrAlarm" as const, label: "Alarme Fajr", val: showFajrAlarm, isUnlocked: true, cardName: "Bilal" },
                  { key: "dhikrCounter" as const, label: "Compteur Dhikr", val: showDhikrCounter, isUnlocked: hasCard("ibrahim"), cardName: "Ibrahim" },
                  { key: "focusColere" as const, label: "Respiration & Focus", val: showFocusColere, isUnlocked: hasCard("omar"), cardName: "Omar" },
                  { key: "rituelSoir" as const, label: "Rituel du Soir", val: showRituelSoir, isUnlocked: hasCard("khadija"), cardName: "Khadija" },
                ].map((item, idx) => (
                  <View
                    key={item.key}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingVertical: 8,
                      borderBottomWidth: idx < 3 ? 1 : 0,
                      borderBottomColor: "rgba(1,45,29,0.06)",
                      opacity: item.isUnlocked ? 1 : 0.5,
                    }}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flex: 1 }}>
                      <Text style={{ fontFamily: "InterSemiBold", fontSize: 14, color: Tokens.colors.neo.primary }}>
                        {item.label}
                      </Text>
                      {!item.isUnlocked && (
                        <Text style={{ fontFamily: "InterMedium", fontSize: 11, color: Tokens.colors.rose[700] }}>
                          (Carte {item.cardName} requise)
                        </Text>
                      )}
                    </View>
                    <Switch
                      value={item.isUnlocked ? item.val : false}
                      disabled={!item.isUnlocked}
                      onValueChange={() => {
                        if (item.isUnlocked) {
                          toggleSectionVisibility(item.key);
                        }
                      }}
                      trackColor={{ false: "rgba(1,45,29,0.15)", true: Tokens.colors.neo.primary }}
                      thumbColor="#FFFFFF"
                    />
                  </View>
                ))}
              </View>
            </NeoCard>
          </View>

          {/* Abonnement Card */}
          <View style={{ gap: Tokens.spacing[3] }}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 12,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: Tokens.colors.gold[600],
              }}
            >
              Abonnement
            </Text>
            <NeoCard variant={isPremium || user?.isAdmin ? "soft" : "gold"} shadow={isPremium || user?.isAdmin ? "jade" : "gold"} shadowSize="sm">
              <View style={{ gap: 12, alignItems: "center", paddingVertical: 4 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <JadeIcon variant={isPremium || user?.isAdmin ? "checkCircle" : "lock"} size={20} color={isPremium || user?.isAdmin ? Tokens.colors.neo.primary : Tokens.colors.gold[800]} />
                  <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 16, color: Tokens.colors.neo.primary }}>
                    {isPremium || user?.isAdmin ? "Jadis Premium Actif" : "Version Gratuite"}
                  </Text>
                </View>
                <Text style={{ fontFamily: "InterRegular", fontSize: 13, color: Tokens.text.secondary, textAlign: "center", lineHeight: 18 }}>
                  {isPremium || user?.isAdmin
                    ? "Merci pour votre généreux soutien. Vous bénéficiez d'un accès illimité à l'intégralité de l'Oumma Jadis."
                    : "Débloquez les diagnostics IA de l'âme, toutes les sagesses de Miftah, les compagnons de cheminement et les outils avancés."}
                </Text>
                {!(isPremium || user?.isAdmin) && (
                  <NeoButton
                    title="Débloquer Premium — 5,99 €/mois"
                    variant="primary"
                    size="sm"
                    onPress={() => setPaywallVisible(true)}
                    style={{ width: "100%" }}
                  />
                )}
              </View>
            </NeoCard>
          </View>

          <View style={{ gap: 12, marginTop: 12 }}>
            <NeoButton
              variant="tertiary"
              size="lg"
              onPress={() => {
                resetTutorials();
                alert("Le guide d'aide de l'application a été réinitialisé ! Retournez à l'accueil pour le visionner.");
              }}
              icon={<JadeIcon variant="star" size={18} color={Tokens.colors.neo.primary} />}
              title="Revoir le guide de l'application"
            />

            <NeoButton variant="secondary" size="lg" onPress={handleLogout}>
              Se déconnecter
            </NeoButton>
          </View>

          <View style={{ alignItems: "center", marginTop: 8 }}>
            <Text
              style={{
                fontFamily: "Inter",
                fontSize: 12,
                color: Tokens.text.muted,
              }}
            >
              Jadis — Version 1.0.0
            </Text>
          </View>
        </ScrollView>
        <Modal visible={paywallVisible} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setPaywallVisible(false)}>
          <SafeAreaView style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
            <View style={{ flexDirection: "row", justifyContent: "flex-end", padding: 16 }}>
              <PressableScale onPress={() => setPaywallVisible(false)} scale={0.9}>
                <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(1,45,29,0.06)", alignItems: "center", justifyContent: "center" }}>
                  <JadeIcon variant="arrow" size={16} color={Tokens.colors.neo.primary} />
                </View>
              </PressableScale>
            </View>
            <PremiumPaywall onSuccess={() => setPaywallVisible(false)} />
          </SafeAreaView>
        </Modal>
      </SafeAreaView>
    </View>
  );
}
