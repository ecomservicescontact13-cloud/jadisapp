import React, { useState } from "react";
import { View, Text, Switch, Pressable } from "react-native";
import { useTokens } from "./design/useTokens";
import NeoCard from "./NeoCard";
import JadeIcon from "./JadeIcon";
import { usePrayerTimes } from "../hooks/usePrayerTimes";
import { useCardsStore } from "../store/cardsStore";
import { useRouter } from "expo-router";
import JadeMascot from "./JadeMascot";

export default function AlarmFajr() {
  const Tokens = useTokens();
  const router = useRouter();
  const { prayerTimes } = usePrayerTimes();
  const { hasCard } = useCardsStore();

  const [isEnabled, setIsEnabled] = useState(false);
  const [offsetMode, setOffsetMode] = useState<"exact" | "10" | "15" | "30" | "custom">("exact");
  const [customHour, setCustomHour] = useState(5);
  const [customMinute, setCustomMinute] = useState(15);
  const [ringtone, setRingtone] = useState<"standard" | "bilal">("standard");

  const isBilalUnlocked = hasCard("bilal");
  const fajrTimeStr = prayerTimes.find((p) => p.key === "fajr")?.formatted || "05:30";

  // Compute active alarm time
  const getAlarmTime = () => {
    if (offsetMode === "custom") {
      return `${String(customHour).padStart(2, "0")}:${String(customMinute).padStart(2, "0")}`;
    }
    const [fajrHour, fajrMin] = fajrTimeStr.split(":").map(Number);
    let totalMinutes = fajrHour * 60 + fajrMin;
    if (offsetMode === "10") totalMinutes -= 10;
    else if (offsetMode === "15") totalMinutes -= 15;
    else if (offsetMode === "30") totalMinutes -= 30;

    if (totalMinutes < 0) totalMinutes += 24 * 60;
    const h = Math.floor(totalMinutes / 60) % 24;
    const m = totalMinutes % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  };

  const handleSelectRingtone = (tone: "standard" | "bilal") => {
    if (tone === "bilal" && !isBilalUnlocked) {
      // Bilal locked: show message or redirect
      alert("Cette sonnerie sacrée est verrouillée. Débloquez la carte Bilal dans la Boutique pour l'activer !");
      return;
    }
    setRingtone(tone);
  };

  return (
    <View style={{ gap: Tokens.spacing[4] }}>
      <View>
        <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: Tokens.colors.gold[600], marginBottom: Tokens.spacing[2] }}>
          Réveil Spirituel
        </Text>
        <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 26, color: Tokens.text.primary }}>
          Alarme Fajr
        </Text>
        <Text style={{ fontFamily: "InterRegular", fontSize: 14, color: Tokens.text.muted, marginTop: Tokens.spacing[1], lineHeight: 20 }}>
          Planifiez votre réveil spirituel pour la prière de l'aube.
        </Text>
      </View>

      <NeoCard variant="green" shadow="jade" contentStyle={{ padding: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <JadeMascot size={36} interactive={false} animate={isEnabled} />
            </View>
            <View>
              <Text style={{ fontFamily: "MerriweatherBold", fontSize: 28, color: Tokens.colors.white }}>
                {getAlarmTime()}
              </Text>
              <Text style={{ fontFamily: "InterMedium", fontSize: 13, color: "rgba(255,255,255,0.75)" }}>
                {isEnabled ? `Sonne à l'aube (${fajrTimeStr})` : "Alarme désactivée"}
              </Text>
            </View>
          </View>
          
          <Switch
            trackColor={{ false: "rgba(255,255,255,0.25)", true: Tokens.colors.gold[400] }}
            thumbColor={Tokens.colors.white}
            ios_backgroundColor="rgba(255,255,255,0.25)"
            onValueChange={setIsEnabled}
            value={isEnabled}
          />
        </View>

        {isEnabled && (
          <View style={{ marginTop: 12, borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.15)", paddingTop: 16 }}>
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: Tokens.colors.white, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>
              Moment du réveil
            </Text>

            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {[
                { id: "exact", label: "À l'heure" },
                { id: "10", label: "-10 min" },
                { id: "15", label: "-15 min" },
                { id: "30", label: "-30 min" },
                { id: "custom", label: "Perso" },
              ].map((opt) => {
                const active = offsetMode === opt.id;
                return (
                  <Pressable
                    key={opt.id}
                    onPress={() => setOffsetMode(opt.id as any)}
                    style={{
                      paddingVertical: 8,
                      paddingHorizontal: 12,
                      borderRadius: 16,
                      backgroundColor: active ? Tokens.colors.gold[400] : "rgba(255,255,255,0.1)",
                      borderWidth: 1,
                      borderColor: active ? Tokens.colors.gold[500] : "rgba(255,255,255,0.15)",
                    }}
                  >
                    <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: active ? "#1C1C1A" : "#FFFFFF" }}>
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {offsetMode === "custom" && (
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 16, backgroundColor: "rgba(255,255,255,0.08)", borderRadius: 16, padding: 12, marginBottom: 16 }}>
                <View style={{ alignItems: "center" }}>
                  <Pressable onPress={() => setCustomHour((h) => (h + 1) % 24)} accessibilityLabel="Augmenter l'heure" accessibilityRole="button" style={{ padding: 4 }}>
                    <JadeIcon variant="arrow" size={16} color="#FFFFFF" />
                  </Pressable>
                  <Text style={{ fontFamily: "InterBold", fontSize: 20, color: "#FFFFFF" }}>
                    {String(customHour).padStart(2, "0")}
                  </Text>
                  <Pressable onPress={() => setCustomHour((h) => (h - 1 + 24) % 24)} accessibilityLabel="Diminuer l'heure" accessibilityRole="button" style={{ padding: 4, transform: [{ rotate: "180deg" }] }}>
                    <JadeIcon variant="arrow" size={16} color="#FFFFFF" />
                  </Pressable>
                </View>
                <Text style={{ fontFamily: "InterBold", fontSize: 20, color: "#FFFFFF" }}>:</Text>
                <View style={{ alignItems: "center" }}>
                  <Pressable onPress={() => setCustomMinute((m) => (m + 5) % 60)} accessibilityLabel="Augmenter les minutes" accessibilityRole="button" style={{ padding: 4 }}>
                    <JadeIcon variant="arrow" size={16} color="#FFFFFF" />
                  </Pressable>
                  <Text style={{ fontFamily: "InterBold", fontSize: 20, color: "#FFFFFF" }}>
                    {String(customMinute).padStart(2, "0")}
                  </Text>
                  <Pressable onPress={() => setCustomMinute((m) => (m - 5 + 60) % 60)} accessibilityLabel="Diminuer les minutes" accessibilityRole="button" style={{ padding: 4, transform: [{ rotate: "180deg" }] }}>
                    <JadeIcon variant="arrow" size={16} color="#FFFFFF" />
                  </Pressable>
                </View>
              </View>
            )}

            <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: Tokens.colors.white, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>
              Sonnerie du réveil
            </Text>

            <View style={{ gap: 8 }}>
              <Pressable
                onPress={() => handleSelectRingtone("standard")}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: 12,
                  borderRadius: 16,
                  backgroundColor: ringtone === "standard" ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.06)",
                  borderWidth: 1.5,
                  borderColor: ringtone === "standard" ? Tokens.colors.gold[400] : "transparent",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <JadeIcon variant="bell" size={18} color="#FFFFFF" />
                  <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, color: "#FFFFFF" }}>
                    Cloches de l'Aube (Standard)
                  </Text>
                </View>
                {ringtone === "standard" && <JadeIcon variant="checkCircle" size={16} color={Tokens.colors.gold[400]} />}
              </Pressable>

              <Pressable
                onPress={() => handleSelectRingtone("bilal")}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: 12,
                  borderRadius: 16,
                  backgroundColor: ringtone === "bilal" ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.06)",
                  borderWidth: 1.5,
                  borderColor: ringtone === "bilal" ? Tokens.colors.gold[400] : "transparent",
                  opacity: isBilalUnlocked ? 1 : 0.65,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <JadeIcon variant="bell" size={18} color="#FFFFFF" />
                  <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, color: "#FFFFFF" }}>
                    Adhan de Bilal (Médine)
                  </Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  {!isBilalUnlocked && (
                    <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, backgroundColor: "rgba(217,174,82,0.2)" }}>
                      <JadeIcon variant="lock" size={12} color={Tokens.colors.gold[400]} />
                    </View>
                  )}
                  {isBilalUnlocked && ringtone === "bilal" && (
                    <JadeIcon variant="checkCircle" size={16} color={Tokens.colors.gold[400]} />
                  )}
                </View>
              </Pressable>
            </View>
          </View>
        )}
      </NeoCard>
    </View>
  );
}
