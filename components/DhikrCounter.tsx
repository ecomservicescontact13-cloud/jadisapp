import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withSequence } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { useTokens } from "./design/useTokens";
import NeoCard from "./NeoCard";
import NeoButton from "./NeoButton";
import PressableScale from "./PressableScale";
import JadeIcon from "./JadeIcon";
import { useCardsStore } from "../store/cardsStore";
import { useSubscriptionStore } from "../store/subscriptionStore";
import { useRefletStore } from "../store/refletStore";
import JadeMascot from "./JadeMascot";

export default function DhikrCounter() {
  const Tokens = useTokens();
  const router = useRouter();
  const { hasCard } = useCardsStore();
  const { isPremium } = useSubscriptionStore();
  const { user } = useRefletStore();

  const hasPremiumAccess = isPremium || user?.isAdmin === true;
  const isIbrahimUnlocked = hasCard("ibrahim");

  if (!hasPremiumAccess) {
    return (
      <View style={{ gap: Tokens.spacing[4] }}>
        <View>
          <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
            Méditation
          </Text>
          <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
            Compteur de Dhikr
          </Text>
        </View>
        <NeoCard variant="gold" shadow="gold" contentStyle={{ padding: 22, alignItems: "center", gap: 16 }}>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(217,174,82,0.1)", alignItems: "center", justifyContent: "center" }}>
            <JadeIcon variant="lock" size={24} color={Tokens.colors.gold[700]} />
          </View>
          <Text style={{ fontFamily: "InterMedium", fontSize: 16, color: Tokens.colors.gold[900], textAlign: "center", lineHeight: 22 }}>
            Le Compteur de Dhikr est réservé aux membres premium.
          </Text>
          <NeoButton
            title="S'abonner à Jadis Premium"
            variant="primary"
            size="md"
            onPress={() => router.push("/(tabs)/profil" as any)}
            icon={<JadeIcon variant="key" size={14} color={Tokens.colors.white} />}
            style={{ width: "100%" }}
          />
        </NeoCard>
      </View>
    );
  }

  if (!isIbrahimUnlocked) {
    return (
      <View style={{ gap: Tokens.spacing[4] }}>
        <View>
          <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
            Méditation
          </Text>
          <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
            Compteur de Dhikr
          </Text>
        </View>
        <NeoCard variant="soft" shadow="jade" contentStyle={{ padding: 22, alignItems: "center", gap: 16 }}>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(1,45,29,0.06)", alignItems: "center", justifyContent: "center" }}>
            <JadeIcon variant="lock" size={24} color={Tokens.colors.neo.primary} />
          </View>
          <Text style={{ fontFamily: "InterMedium", fontSize: 16, color: Tokens.text.secondary, textAlign: "center", lineHeight: 22 }}>
            Le Compteur de Dhikr est verrouillé. Débloquez la carte Ibrahim dans la Boutique pour y accéder.
          </Text>
          <NeoButton
            title="Débloquer la carte Ibrahim"
            variant="gold"
            size="md"
            onPress={() => router.push("/(tabs)/miftah/boutique" as any)}
            icon={<JadeIcon variant="key" size={14} color={Tokens.colors.neo.primary} />}
          />
        </NeoCard>
      </View>
    );
  }

  const [count, setCount] = useState(0);
  const [activePhrase, setActivePhrase] = useState("SubhanAllah");
  const scale = useSharedValue(1);

  const phrases = [
    { text: "SubhanAllah", translation: "Gloire à Allah", free: true },
    { text: "Alhamdulillah", translation: "Louange à Allah", free: false },
    { text: "Allahu Akbar", translation: "Allah est le plus Grand", free: false },
    { text: "Astaghfirullah", translation: "Je demande pardon à Allah", free: false },
  ];

  const increment = () => {
    setCount((c) => c + 1);
    scale.value = withSequence(
      withSpring(1.1, { stiffness: 400, damping: 10 }),
      withSpring(1, { stiffness: 400, damping: 10 })
    );
  };

  const reset = () => setCount(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleSelectPhrase = (phrase: typeof phrases[0]) => {
    if (!phrase.free && !isIbrahimUnlocked) {
      alert("Ce Dhikr sacré nécessite la carte Ibrahim. Débloquez-la dans la Boutique pour méditer sur d'autres invocations !");
      return;
    }
    setActivePhrase(phrase.text);
    setCount(0); // reset count on phrase change
  };

  return (
    <View style={{ gap: Tokens.spacing[4] }}>
      <View>
        <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
          Méditation
        </Text>
        <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
          Compteur de Dhikr
        </Text>
        <Text style={{ fontFamily: "InterRegular", fontSize: 14, color: Tokens.text.muted, marginTop: Tokens.spacing[1], lineHeight: 20 }}>
          Répétez les formules de dhikr et cultivez la paix intérieure.
        </Text>
      </View>

      <NeoCard variant="soft" shadow="gold" contentStyle={{ padding: 20, alignItems: "center" }}>
        {/* Phrase Selector */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 20 }}>
          {phrases.map((phrase) => {
            const isSelected = activePhrase === phrase.text;
            const isLocked = !phrase.free && !isIbrahimUnlocked;
            return (
              <Pressable
                key={phrase.text}
                onPress={() => handleSelectPhrase(phrase)}
                style={({ pressed }) => ({
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 16,
                  backgroundColor: isSelected
                    ? Tokens.colors.gold[500]
                    : "rgba(28,28,26,0.05)",
                  borderWidth: 1,
                  borderColor: isSelected ? Tokens.colors.gold[600] : "rgba(28,28,26,0.08)",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  opacity: pressed ? 0.9 : 1,
                })}
              >
                <Text
                  style={{
                    fontFamily: "InterSemiBold",
                    fontSize: 12,
                    color: isSelected ? "#1C1C1A" : Tokens.colors.ink[400],
                  }}
                >
                  {phrase.text}
                </Text>
                {isLocked && <JadeIcon variant="lock" size={10} color={Tokens.colors.ink[300]} />}
              </Pressable>
            );
          })}
        </View>

        <Animated.View style={[{ alignItems: "center", justifyContent: "center", marginBottom: 24 }, animatedStyle]}>
          <JadeMascot size={70} interactive={true} animate={true} />
          <Text style={{ fontFamily: "MerriweatherBold", fontSize: 48, color: Tokens.colors.gold[600], marginTop: 4 }}>
            {count}
          </Text>
          <Text style={{ fontFamily: "InterItalic", fontSize: 13, color: Tokens.text.muted, marginTop: -4 }}>
            {phrases.find((p) => p.text === activePhrase)?.translation || ""}
          </Text>
        </Animated.View>
        
        <View style={{ flexDirection: "row", gap: 16, width: "100%", paddingHorizontal: 10 }}>
          <PressableScale onPress={reset} scale={0.9} style={{ flex: 1, height: 60, borderRadius: 30, backgroundColor: "rgba(28,28,26,0.05)", alignItems: "center", justifyContent: "center" }}>
            <JadeIcon variant="arrow" size={22} color={Tokens.colors.ink[400]} />
          </PressableScale>

          <PressableScale onPress={increment} scale={0.95} style={{ flex: 3, height: 60, borderRadius: 30, backgroundColor: Tokens.colors.gold[500], alignItems: "center", justifyContent: "center", shadowColor: Tokens.colors.gold[500], shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 }}>
            <Text style={{ fontFamily: "InterBold", fontSize: 17, color: "#1C1C1A" }}>
              {activePhrase}
            </Text>
          </PressableScale>
        </View>
      </NeoCard>
    </View>
  );
}
