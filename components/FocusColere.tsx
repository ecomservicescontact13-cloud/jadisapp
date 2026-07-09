import React, { useState, useEffect, useRef } from "react";
import { View, Text, Pressable } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence, Easing } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { useTokens } from "./design/useTokens";
import NeoCard from "./NeoCard";
import JadeIcon from "./JadeIcon";
import { useCardsStore } from "../store/cardsStore";
import { useSubscriptionStore } from "../store/subscriptionStore";
import { useRefletStore } from "../store/refletStore";
import NeoButton from "./NeoButton";
import JadeMascot from "./JadeMascot";
import PressableScale from "./PressableScale";

export default function FocusColere() {
  const Tokens = useTokens();
  const router = useRouter();
  const { hasCard } = useCardsStore();
  const { isPremium } = useSubscriptionStore();
  const { user } = useRefletStore();

  const hasPremiumAccess = isPremium || user?.isAdmin === true;
  const isOmarUnlocked = hasCard("omar");

  if (!hasPremiumAccess) {
    return (
      <View style={{ gap: Tokens.spacing[4] }}>
        <View>
          <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
            Maîtrise de Soi
          </Text>
          <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
            Calme & Focus
          </Text>
        </View>
        <NeoCard variant="gold" shadow="gold" contentStyle={{ padding: 22, alignItems: "center", gap: 16 }}>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(217,174,82,0.1)", alignItems: "center", justifyContent: "center" }}>
            <JadeIcon variant="lock" size={24} color={Tokens.colors.gold[700]} />
          </View>
          <Text style={{ fontFamily: "InterMedium", fontSize: 16, color: Tokens.colors.gold[900], textAlign: "center", lineHeight: 22 }}>
            La respiration Calme & Focus est réservée aux membres premium.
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

  if (!isOmarUnlocked) {
    return (
      <View style={{ gap: Tokens.spacing[4] }}>
        <View>
          <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
            Maîtrise de Soi
          </Text>
          <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
            Calme & Focus
          </Text>
        </View>
        <NeoCard variant="soft" shadow="rose" contentStyle={{ padding: 22, alignItems: "center", gap: 16 }}>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(155,35,53,0.06)", alignItems: "center", justifyContent: "center" }}>
            <JadeIcon variant="lock" size={24} color={Tokens.colors.rose[700]} />
          </View>
          <Text style={{ fontFamily: "InterMedium", fontSize: 16, color: Tokens.text.secondary, textAlign: "center", lineHeight: 22 }}>
            L'exercice de Cohérence Cardiaque et Box Breathing est verrouillé. Débloquez la carte Omar dans la Boutique pour y accéder.
          </Text>
          <NeoButton
            title="Débloquer la carte Omar"
            variant="gold"
            size="md"
            onPress={() => router.push("/(tabs)/miftah/boutique" as any)}
            icon={<JadeIcon variant="key" size={14} color={Tokens.colors.neo.primary} />}
          />
        </NeoCard>
      </View>
    );
  }

  const [mode, setMode] = useState<"standard" | "omar">(isOmarUnlocked ? "omar" : "standard");
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold1" | "exhale" | "hold2">("inhale");
  const [secondsLeft, setSecondsLeft] = useState(4);
  const timerRef = useRef<any>(null);

  const circleScale = useSharedValue(1);

  const handleToggleMode = (newMode: "standard" | "omar") => {
    if (newMode === "omar" && !isOmarUnlocked) {
      alert("La Force d'Omar est verrouillée. Débloquez la carte Omar dans la Boutique pour accéder à l'exercice de respiration avancée (Box Breathing) !");
      return;
    }
    setMode(newMode);
    stopExercise();
  };

  const startExercise = () => {
    setIsActive(true);
    setPhase("inhale");
    setSecondsLeft(4);
    triggerCircleAnimation("inhale");
  };

  const stopExercise = () => {
    setIsActive(false);
    circleScale.value = withTiming(1, { duration: 300 });
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const triggerCircleAnimation = (currentPhase: typeof phase) => {
    if (currentPhase === "inhale") {
      circleScale.value = withTiming(1.6, { duration: 4000, easing: Easing.linear });
    } else if (currentPhase === "exhale") {
      circleScale.value = withTiming(1, { duration: 4000, easing: Easing.linear });
    } else {
      // hold phases: keep current scale
    }
  };

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev > 1) {
            return prev - 1;
          } else {
            // transition to next phase
            setPhase((currPhase) => {
              let nextPhase: typeof phase = "inhale";
              if (mode === "standard") {
                nextPhase = currPhase === "inhale" ? "exhale" : "inhale";
              } else {
                if (currPhase === "inhale") nextPhase = "hold1";
                else if (currPhase === "hold1") nextPhase = "exhale";
                else if (currPhase === "exhale") nextPhase = "hold2";
                else nextPhase = "inhale";
              }
              triggerCircleAnimation(nextPhase);
              return nextPhase;
            });
            return 4; // all phases are 4 seconds
          }
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, mode]);

  const animatedCircleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: circleScale.value }],
  }));

  const getPhaseText = () => {
    if (phase === "inhale") return "INSPIREZ";
    if (phase === "hold1") return "MAINTENEZ (APNÉE)";
    if (phase === "exhale") return "EXPIREZ";
    return "MAINTENEZ (VIDE)";
  };

  const getPhaseDesc = () => {
    if (phase === "inhale") return "Prenez de l'air par le nez...";
    if (phase === "hold1") return "Gardez les poumons pleins...";
    if (phase === "exhale") return "Rejetez l'air par la bouche...";
    return "Restez poumons vides...";
  };

  return (
    <View style={{ gap: Tokens.spacing[4] }}>
      <View>
        <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
          Maîtrise de Soi
        </Text>
        <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
          Calme & Focus
        </Text>
        <Text style={{ fontFamily: "InterRegular", fontSize: 14, color: Tokens.text.muted, marginTop: Tokens.spacing[1], lineHeight: 20 }}>
          Apaisez votre esprit et calmez la colère par la respiration consciente.
        </Text>
      </View>

      <NeoCard variant="soft" shadow="rose" contentStyle={{ padding: 20, alignItems: "center" }}>
        {/* Toggle Mode */}
        <View style={{ flexDirection: "row", gap: 10, marginBottom: 20, width: "100%" }}>
          <PressableScale
            onPress={() => handleToggleMode("standard")}
            scale={0.96}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: 12,
              backgroundColor: mode === "standard" ? Tokens.colors.rose[700] : "rgba(155,35,53,0.05)",
              borderWidth: 1,
              borderColor: mode === "standard" ? Tokens.colors.rose[700] : "rgba(155,35,53,0.15)",
              alignItems: "center",
            }}
          >
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: mode === "standard" ? "#FFFFFF" : Tokens.colors.rose[700] }}>
              Respiration simple
            </Text>
          </PressableScale>

          <PressableScale
            onPress={() => handleToggleMode("omar")}
            scale={0.96}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: 12,
              backgroundColor: mode === "omar" ? Tokens.colors.rose[700] : "rgba(155,35,53,0.05)",
              borderWidth: 1,
              borderColor: mode === "omar" ? Tokens.colors.rose[700] : "rgba(155,35,53,0.15)",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 6,
              opacity: isOmarUnlocked ? 1 : 0.75,
            }}
          >
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: mode === "omar" ? "#FFFFFF" : Tokens.colors.rose[700] }}>
              Force d'Omar
            </Text>
            {!isOmarUnlocked && <JadeIcon variant="lock" size={10} color={Tokens.colors.rose[700]} />}
          </PressableScale>
        </View>

        {isActive ? (
          <View style={{ alignItems: "center", width: "100%", paddingVertical: 12 }}>
            {/* Pulsing circle container */}
            <View style={{ width: 140, height: 140, borderRadius: 70, backgroundColor: "rgba(155,35,53,0.08)", alignItems: "center", justifyContent: "center", marginBottom: 24, overflow: "hidden" }}>
              <Animated.View
                style={[
                  {
                    width: 90,
                    height: 90,
                    alignItems: "center",
                    justifyContent: "center",
                  },
                  animatedCircleStyle,
                ]}
              >
                <JadeMascot size={80} interactive={false} animate={isActive} />
              </Animated.View>
              <View style={{ position: "absolute", bottom: 10, alignItems: "center" }}>
                <Text style={{ fontFamily: "MerriweatherBold", fontSize: 16, color: Tokens.colors.rose[700] }}>
                  {secondsLeft}s
                </Text>
              </View>
            </View>

            <Text style={{ fontFamily: "InterBold", fontSize: 16, color: Tokens.colors.rose[700], letterSpacing: 1.5, marginBottom: 4 }}>
              {getPhaseText()}
            </Text>
            <Text style={{ fontFamily: "Inter", fontSize: 13, color: Tokens.text.muted, marginBottom: 24 }}>
              {getPhaseDesc()}
            </Text>

            <NeoButton variant="secondary" size="md" onPress={stopExercise} style={{ width: "60%" }}>
              Arrêter l'exercice
            </NeoButton>
          </View>
        ) : (
          <View style={{ alignItems: "center", paddingVertical: 16, gap: 16, width: "100%" }}>
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: "rgba(155,35,53,0.06)", alignItems: "center", justifyContent: "center" }}>
              <JadeIcon variant="heart" size={28} color={Tokens.colors.rose[700]} />
            </View>
            
            <View style={{ alignItems: "center", gap: 4 }}>
              <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 18, color: Tokens.text.primary }}>
                {mode === "standard" ? "Cohérence Cardiaque" : "Box Breathing (4-4-4-4)"}
              </Text>
              <Text style={{ fontFamily: "Inter", fontSize: 13, color: Tokens.text.muted, textAlign: "center", paddingHorizontal: 24, lineHeight: 18 }}>
                {mode === "standard"
                  ? "Cycle simple de 4s d'inspiration et 4s d'expiration pour synchroniser le rythme cardiaque."
                  : "Technique utilisée pour maîtriser le stress et l'impulsivité. Inspire, retiens, expire, retiens."}
              </Text>
            </View>

            {mode === "omar" && (
              <View style={{ backgroundColor: "rgba(155,35,53,0.05)", borderRadius: 16, padding: 14, borderWidth: 1, borderColor: "rgba(155,35,53,0.08)", width: "100%" }}>
                <Text style={{ fontFamily: "InterSemiBold", fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: Tokens.colors.rose[700], marginBottom: 4 }}>
                  La force d'Omar
                </Text>
                <Text style={{ fontFamily: "InterItalic", fontSize: 13, color: Tokens.text.secondary, lineHeight: 18 }}>
                  "La force n’est pas dans la dureté du corps. La force est de se maîtriser lors de la colère."
                </Text>
              </View>
            )}

            <NeoButton variant="primary" size="md" onPress={startExercise} style={{ width: "80%" }}>
              Commencer
            </NeoButton>
          </View>
        )}
      </NeoCard>
    </View>
  );
}
