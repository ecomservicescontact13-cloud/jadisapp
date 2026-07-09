import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useTokens } from "./design/useTokens";
import NeoCard from "./NeoCard";
import JadeIcon from "./JadeIcon";
import { useCardsStore } from "../store/cardsStore";
import { useSubscriptionStore } from "../store/subscriptionStore";
import { useRefletStore } from "../store/refletStore";
import NeoButton from "./NeoButton";
import JadeMascot from "./JadeMascot";

export default function RituelSoir() {
  const Tokens = useTokens();
  const router = useRouter();
  const { hasCard } = useCardsStore();
  const { isPremium } = useSubscriptionStore();
  const { user } = useRefletStore();

  const hasPremiumAccess = isPremium || user?.isAdmin === true;
  const isKhadijaUnlocked = hasCard("khadija");

  if (!hasPremiumAccess) {
    return (
      <View style={{ gap: Tokens.spacing[4] }}>
        <View>
          <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
            Fin de journée
          </Text>
          <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
            Rituel du Soir
          </Text>
        </View>
        <NeoCard variant="gold" shadow="gold" contentStyle={{ padding: 22, alignItems: "center", gap: 16 }}>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(217,174,82,0.1)", alignItems: "center", justifyContent: "center" }}>
            <JadeIcon variant="lock" size={24} color={Tokens.colors.gold[700]} />
          </View>
          <Text style={{ fontFamily: "InterMedium", fontSize: 16, color: Tokens.colors.gold[900], textAlign: "center", lineHeight: 22 }}>
            Le Rituel du Soir est réservé aux membres premium.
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

  if (!isKhadijaUnlocked) {
    return (
      <View style={{ gap: Tokens.spacing[4] }}>
        <View>
          <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
            Fin de journée
          </Text>
          <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
            Rituel du Soir
          </Text>
        </View>
        <NeoCard variant="soft" shadow="jade" contentStyle={{ padding: 22, alignItems: "center", gap: 16 }}>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(1,45,29,0.06)", alignItems: "center", justifyContent: "center" }}>
            <JadeIcon variant="lock" size={24} color={Tokens.colors.neo.primary} />
          </View>
          <Text style={{ fontFamily: "InterMedium", fontSize: 16, color: Tokens.text.secondary, textAlign: "center", lineHeight: 22 }}>
            Le Rituel du Soir (gratitude guidée et réassurance de l'âme) est verrouillé. Débloquez la carte Khadija pour clore votre journée en paix.
          </Text>
          <NeoButton
            title="Débloquer la carte Khadija"
            variant="gold"
            size="md"
            onPress={() => router.push("/(tabs)/miftah/boutique" as any)}
            icon={<JadeIcon variant="key" size={14} color={Tokens.colors.neo.primary} />}
          />
        </NeoCard>
      </View>
    );
  }

  const [mode, setMode] = useState<"standard" | "khadija">(isKhadijaUnlocked ? "khadija" : "standard");
  const [gratitude1, setGratitude1] = useState("");
  const [gratitude2, setGratitude2] = useState("");
  const [gratitude3, setGratitude3] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  const handleToggleMode = (newMode: "standard" | "khadija") => {
    if (newMode === "khadija" && !isKhadijaUnlocked) {
      alert("Le Rituel de Khadija est verrouillé. Débloquez la carte Khadija dans la Boutique pour accéder aux gratitudes guidées et invocations protectrices !");
      return;
    }
    setMode(newMode);
    setIsCompleted(false);
  };

  const handleSubmit = () => {
    if (mode === "standard" && !gratitude1.trim()) {
      alert("Veuillez exprimer au moins une gratitude.");
      return;
    }
    if (mode === "khadija" && (!gratitude1.trim() || !gratitude2.trim() || !gratitude3.trim())) {
      alert("Remplissez les trois gratitudes pour compléter le rituel de Khadija.");
      return;
    }
    setIsCompleted(true);
  };

  const handleReset = () => {
    setGratitude1("");
    setGratitude2("");
    setGratitude3("");
    setIsCompleted(false);
  };

  return (
    <View style={{ gap: Tokens.spacing[4] }}>
      <View>
        <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
          Rituel
        </Text>
        <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
          Rituel du Soir
        </Text>
        <Text style={{ fontFamily: "InterRegular", fontSize: 14, color: Tokens.text.muted, marginTop: Tokens.spacing[1], lineHeight: 20 }}>
          Clôturez votre journée avec sérénité et gratitude.
        </Text>
      </View>

      <NeoCard variant="soft" shadow="rose" contentStyle={{ padding: 20 }}>
        {/* Toggle Mode */}
        <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
          <Pressable
            onPress={() => handleToggleMode("standard")}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: 12,
              backgroundColor: mode === "standard" ? Tokens.colors.neo.secondary : "rgba(172,36,113,0.05)",
              borderWidth: 1,
              borderColor: mode === "standard" ? Tokens.colors.neo.secondary : "rgba(172,36,113,0.15)",
              alignItems: "center",
            }}
          >
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: mode === "standard" ? "#FFFFFF" : Tokens.colors.neo.secondary }}>
              Gratitude simple
            </Text>
          </Pressable>

          <Pressable
            onPress={() => handleToggleMode("khadija")}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: 12,
              backgroundColor: mode === "khadija" ? Tokens.colors.neo.secondary : "rgba(172,36,113,0.05)",
              borderWidth: 1,
              borderColor: mode === "khadija" ? Tokens.colors.neo.secondary : "rgba(172,36,113,0.15)",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 6,
              opacity: isKhadijaUnlocked ? 1 : 0.75,
            }}
          >
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: mode === "khadija" ? "#FFFFFF" : Tokens.colors.neo.secondary }}>
              Rituel de Khadija
            </Text>
            {!isKhadijaUnlocked && <JadeIcon variant="lock" size={10} color={Tokens.colors.neo.secondary} />}
          </Pressable>
        </View>

        {!isCompleted ? (
          <View style={{ gap: 12 }}>
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, color: Tokens.text.primary, lineHeight: 18 }}>
              {mode === "standard"
                ? "Quelle est la principale bénédiction dont tu souhaites remercier ton Créateur aujourd'hui ?"
                : "Note trois bienfaits ou petits bonheurs de cette journée :"}
            </Text>

            <TextInput
              style={{
                height: 48,
                borderRadius: 14,
                borderWidth: 1.5,
                borderColor: "rgba(1,45,29,0.15)",
                backgroundColor: "rgba(255,255,255,0.7)",
                paddingHorizontal: 16,
                fontFamily: "Inter",
                fontSize: 14,
                color: Tokens.colors.neo.primary,
              }}
              placeholder="1. Une chose de positif aujourd'hui..."
              placeholderTextColor="rgba(1,45,29,0.3)"
              value={gratitude1}
              onChangeText={setGratitude1}
            />

            {mode === "khadija" && (
              <>
                <TextInput
                  style={{
                    height: 48,
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: "rgba(1,45,29,0.15)",
                    backgroundColor: "rgba(255,255,255,0.7)",
                    paddingHorizontal: 16,
                    fontFamily: "Inter",
                    fontSize: 14,
                    color: Tokens.colors.neo.primary,
                  }}
                  placeholder="2. Un geste, une parole agréable..."
                  placeholderTextColor="rgba(1,45,29,0.3)"
                  value={gratitude2}
                  onChangeText={setGratitude2}
                />
                <TextInput
                  style={{
                    height: 48,
                    borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: "rgba(1,45,29,0.15)",
                    backgroundColor: "rgba(255,255,255,0.7)",
                    paddingHorizontal: 16,
                    fontFamily: "Inter",
                    fontSize: 14,
                    color: Tokens.colors.neo.primary,
                  }}
                  placeholder="3. Une épreuve surmontée..."
                  placeholderTextColor="rgba(1,45,29,0.3)"
                  value={gratitude3}
                  onChangeText={setGratitude3}
                />

                <View style={{ backgroundColor: "rgba(217,174,82,0.1)", borderRadius: 16, padding: 14, borderLeftWidth: 3, borderLeftColor: Tokens.colors.gold[500] }}>
                  <Text style={{ fontFamily: "InterSemiBold", fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: Tokens.colors.gold[700], marginBottom: 4 }}>
                    Invocation protectrice
                  </Text>
                  <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 14, color: Tokens.colors.neo.primary, lineHeight: 18 }}>
                    "Bismika Allahumma amutu wa ahya."
                  </Text>
                  <Text style={{ fontFamily: "InterItalic", fontSize: 12, color: Tokens.text.muted, marginTop: 2 }}>
                    (En ton nom, ô Allah, je meurs et je vis)
                  </Text>
                </View>

                <View style={{ backgroundColor: "rgba(1,45,29,0.04)", borderRadius: 16, padding: 14, borderWidth: 1, borderColor: "rgba(1,45,29,0.06)", flexDirection: "row", alignItems: "center", gap: 12 }}>
                  <JadeMascot size={44} interactive={true} animate={true} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: "InterSemiBold", fontSize: 11, letterSpacing: 0.8, textTransform: "uppercase", color: Tokens.colors.neo.primary, marginBottom: 4 }}>
                      Le soutien de Khadija
                    </Text>
                    <Text style={{ fontFamily: "InterItalic", fontSize: 13, color: Tokens.text.secondary, lineHeight: 18 }}>
                      "Non, par Allah ! Jamais Allah ne t’abandonnera ni ne t’humiliera."
                    </Text>
                  </View>
                </View>
              </>
            )}

            <NeoButton variant="green" size="md" onPress={handleSubmit} style={{ marginTop: 8 }}>
              Enregistrer mon rituel
            </NeoButton>
          </View>
        ) : (
          <View style={{ alignItems: "center", paddingVertical: 12, gap: 12 }}>
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: "rgba(1,45,29,0.1)", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <JadeMascot size={48} interactive={false} animate={true} />
            </View>
            <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 18, color: Tokens.colors.neo.primary }}>
              Sakina enregistrée
            </Text>
            <Text style={{ fontFamily: "Inter", fontSize: 13, color: Tokens.text.muted, textAlign: "center", paddingHorizontal: 12 }}>
              {mode === "standard"
                ? "Ta gratitude a été ancrée dans ton reflet. Passe une nuit paisible."
                : "Les trois bienfaits de ta journée ont été capturés. Sous la bienveillance de Khadija, repose-toi sereinement."}
            </Text>
            <Pressable onPress={handleReset} style={{ marginTop: 8 }}>
              <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: Tokens.colors.gold[700], textDecorationLine: "underline" }}>
                Modifier mes notes
              </Text>
            </Pressable>
          </View>
        )}
      </NeoCard>
    </View>
  );
}
