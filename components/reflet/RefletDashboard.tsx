import React from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { useTokens } from "../design/useTokens";

import NeoCard from "../NeoCard";
import NeoButton from "../NeoButton";
import JadeIcon from "../JadeIcon";
import ScoreRing from "./ScoreRing";
import RefletHistoryStrip from "./RefletHistoryStrip";
import { useRefletStore } from "../../store/refletStore";
import { useRefletDashboard } from "../../hooks/useRefletDashboard";
import { DOMAIN_LABELS } from "../../data/refletArchetypes";
import { RefletDomain } from "../../types/reflet";
import { usePrayerStore } from "../../store/prayerStore";

export default function RefletDashboard() {
  const Tokens = useTokens();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { resetOnboarding } = useRefletStore();
  const { profile, score, advice, history, completedHabits, totalHabits } = useRefletDashboard();
  const completedPrayersCount = usePrayerStore((s) => s.completed.size);

  if (!profile) return null;

  const todayLabel = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const weaknessLabels = profile.weaknesses.map((w) => DOMAIN_LABELS[w as RefletDomain] || w).join(", ");
  
  // Compute strengths based on the highest domain scores
  const strengthKeys = (Object.keys(profile.scores) as RefletDomain[])
    .sort((a, b) => profile.scores[b] - profile.scores[a])
    .slice(0, 2);
  const strengthLabels = strengthKeys.map((s) => DOMAIN_LABELS[s] || s).join(", ");

  return (
    <View style={{ gap: 20 }}>
      {/* Header — Archetype */}
      <View style={{ alignItems: "center", gap: 10 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            paddingHorizontal: 14,
            paddingVertical: 6,
            borderRadius: Tokens.radii.full,
            backgroundColor: Tokens.colors.neo.gold,
            borderWidth: 2,
            borderColor: Tokens.colors.neo.primary,
            ...Tokens.shadows.neoGold,
          }}
        >
          <JadeIcon variant="reflet" size={14} color={Tokens.colors.neo.primary} />
          <Text
            style={{
              fontFamily: "InterBold",
              fontSize: 10,
              letterSpacing: 1.2,
              color: Tokens.colors.neo.primary,
              textTransform: "uppercase",
            }}
          >
            Ton reflet
          </Text>
        </View>

        <Text
          style={{
            fontFamily: "MerriweatherSemiBold",
            fontSize: width < 360 ? 36 : 42,
            color: Tokens.colors.neo.primary,
            textAlign: "center",
            letterSpacing: -0.5,
            lineHeight: width < 360 ? 40 : 46,
          }}
        >
          {profile.archetype}
        </Text>

        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 13,
            color: Tokens.text.muted,
            textAlign: "center",
            textTransform: "capitalize",
          }}
        >
          {todayLabel}
        </Text>
      </View>

      {/* Main Score Ring card */}
      <NeoCard variant="outlined" shadow="jade" shadowSize="lg" contentStyle={{ padding: 24, alignItems: "center" }}>
        <ScoreRing score={score} size={150} strokeWidth={12} />
        <Text
          style={{
            fontFamily: "InterSemiBold",
            fontSize: 15,
            color: Tokens.text.muted,
            marginTop: 16,
            textAlign: "center",
          }}
        >
          Indice global de votre harmonie spirituelle
        </Text>
      </NeoCard>

      {/* Score Scale Guide */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 12, marginTop: -8 }}>
        <Text style={{ fontFamily: "InterMedium", fontSize: 13, color: Tokens.text.muted }}>
          0 - 10 : En chemin
        </Text>
        <Text style={{ fontFamily: "InterMedium", fontSize: 13, color: Tokens.text.muted }}>
          11 - 49 : Éveil
        </Text>
        <Text style={{ fontFamily: "InterMedium", fontSize: 13, color: Tokens.text.muted }}>
          50 - 99 : Harmonie
        </Text>
        <Text style={{ fontFamily: "InterBold", fontSize: 13, color: Tokens.colors.gold[700] }}>
          100 : Parfait
        </Text>
      </View>

      {/* History strip */}
      <NeoCard variant="outlined" shadow="jade" contentStyle={{ padding: 20 }}>
        <RefletHistoryStrip history={history} />
      </NeoCard>

      {/* Dynamic Spiritual Diagnostics Card */}
      <NeoCard variant="soft" shadow="jade" contentStyle={{ padding: 22, gap: 16 }}>
        <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 18, color: Tokens.colors.neo.primary }}>
          Diagnostic spirituel de l'âme
        </Text>
        <Text style={{ fontFamily: "InterRegular", fontSize: 17, color: Tokens.text.primary, lineHeight: 25 }}>
          {score === 0
            ? "Votre miroir intérieur est voilé aujourd'hui. Vos prières et adhkars n'ont pas encore été commencés. Prenez quelques minutes pour méditer et accomplir votre premier acte de dévotion."
            : completedPrayersCount === 0
            ? "Vos intentions sont nobles, mais vos prières quotidiennes attendent d'être accomplies. La prière est la colonne vertébrale de l'équilibre. C'est le moment de vous reconnecter."
            : completedHabits === 0
            ? "Vos prières sont à jour, mais vos habitudes spirituelles et d'énergie physique (Coran, sport, gratitude...) n'ont pas encore été commencées. Arrosez votre jardin intérieur en cochant une habitude."
            : score < 50
            ? `Votre âme chemine avec courage. Votre profil "${profile.archetype}" est actif, mais certains domaines manquent d'attention. Renforcez vos points faibles (${weaknessLabels}) pour retrouver l'équilibre.`
            : score < 90
            ? "Une belle harmonie émane de vous aujourd'hui. Vos prières sont régulières et vos rituels progressent. Poursuivez sur cette voie pour atteindre la sérénité complète."
            : "Harmonie absolue. Votre cœur et votre corps sont parfaitement alignés aujourd'hui. Vos prières, habitudes et méditations quotidiennes sont accomplis. Votre âme rayonne."}
        </Text>

        <View style={{ borderTopWidth: 1, borderTopColor: "rgba(1,45,29,0.06)", paddingTop: 14, gap: 8 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ fontFamily: "InterMedium", fontSize: 15, color: Tokens.text.muted }}>
              Points forts :
            </Text>
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 15, color: Tokens.colors.neo.primary, textAlign: "right" }}>
              {strengthLabels || "Aucun détecté"}
            </Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ fontFamily: "InterMedium", fontSize: 15, color: Tokens.text.muted }}>
              Axes d'amélioration :
            </Text>
            <Text style={{ fontFamily: "InterSemiBold", fontSize: 15, color: Tokens.colors.rose[700], textAlign: "right" }}>
              {weaknessLabels || "Aucun détecté"}
            </Text>
          </View>
        </View>
      </NeoCard>

      {/* Daily Spiritual Quest Card */}
      {(() => {
        const getDailyQuest = () => {
          if (completedPrayersCount < 5) {
            return {
              title: "Accomplir les 5 prières",
              desc: "Validez toutes vos prières rituelles aujourd'hui pour ancrer votre journée.",
              icon: "calendar" as const,
            };
          }
          if (completedHabits < totalHabits) {
            return {
              title: "Compléter vos habitudes",
              desc: "Validez au moins une habitude spirituelle ou physique dans votre journal quotidien.",
              icon: "check" as const,
            };
          }
          return {
            title: "Quête de sagesse",
            desc: "Étudiez une nouvelle leçon dans Miftah pour acquérir des clés et de la connaissance.",
            icon: "bookOpen" as const,
          };
        };
        const quest = getDailyQuest();
        return (
          <NeoCard variant="gold" shadow="gold" contentStyle={{ padding: 22, gap: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.4)", alignItems: "center", justifyContent: "center" }}>
                <JadeIcon variant={quest.icon} size={16} color={Tokens.colors.neo.primary} />
              </View>
              <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 17, color: Tokens.colors.neo.primary }}>
                Quête spirituelle du jour
              </Text>
            </View>
            <View style={{ gap: 4 }}>
              <Text style={{ fontFamily: "InterSemiBold", fontSize: 15, color: Tokens.colors.neo.primary }}>
                {quest.title}
              </Text>
              <Text style={{ fontFamily: "InterRegular", fontSize: 14, color: Tokens.colors.gold[900], lineHeight: 20 }}>
                {quest.desc}
              </Text>
            </View>
          </NeoCard>
        );
      })()}

      {/* Bottom Simplified Actions */}
      <View style={{ flexDirection: "row", gap: 12, marginTop: 4 }}>
        <NeoButton
          variant="secondary"
          style={{ flex: 1 }}
          onPress={() => router.push("/reflet/semaine" as any)}
          title="Récap de la semaine"
        />

        <NeoButton
          variant="tertiary"
          style={{ flex: 1 }}
          onPress={resetOnboarding}
          title="Refaire le test"
        />
      </View>
    </View>
  );
}
