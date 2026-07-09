import React, { useState } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useTokens } from "./design/useTokens";
import NeoCard from "./NeoCard";
import NeoButton from "./NeoButton";
import JadeIcon from "./JadeIcon";
import PressableScale from "./PressableScale";
import { useSubscriptionStore } from "../store/subscriptionStore";

interface PremiumPaywallProps {
  onSuccess?: () => void;
}

export default function PremiumPaywall({ onSuccess }: PremiumPaywallProps) {
  const Tokens = useTokens();
  const { price, purchasePremium, restorePurchases } = useSubscriptionStore();
  const [loading, setLoading] = useState(false);
  const [restoring, setRestoring] = useState(false);

  const handleSubscribe = async () => {
    try {
      setLoading(true);
      const success = await purchasePremium();
      if (success) {
        onSuccess?.();
      }
    } catch (err) {
      alert("Une erreur est survenue lors de la souscription.");
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async () => {
    try {
      setRestoring(true);
      const success = await restorePurchases();
      if (success) {
        alert("Achats restaurés avec succès !");
        onSuccess?.();
      }
    } catch (err) {
      alert("Aucun abonnement actif trouvé.");
    } finally {
      setRestoring(false);
    }
  };

  const benefits = [
    {
      title: "Diagnostic IA du Reflet",
      desc: "Analyse en temps réel de votre âme, recommandations personnalisées et historique complet.",
      icon: "sun" as const,
    },
    {
      title: "Toutes les clés de Miftah",
      desc: "Étudiez l'intégralité des leçons inspirantes et débloquez votre esprit avec les quiz.",
      icon: "bookOpen" as const,
    },
    {
      title: "Cercles & Compagnons (Oumma)",
      desc: "Rejoignez un groupe de soutien de 3-5 croyants ou che臨界inez en binôme privé sans aucun jugement.",
      icon: "community" as const,
    },
    {
      title: "Outils Spirituels Débloqués",
      desc: "Accès complet au Compteur de Dhikr, Box Breathing, et au Rituel du Soir guidé.",
      icon: "star" as const,
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}
      contentContainerStyle={{ padding: 24, paddingBottom: 60, gap: 28 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Visual Header */}
      <View style={{ alignItems: "center", marginTop: 20, gap: 12 }}>
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 24,
            backgroundColor: Tokens.colors.neo.greenPale,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 2,
            borderColor: Tokens.colors.neo.gold,
            ...Tokens.shadows.neoGold,
          }}
        >
          <JadeIcon variant="miftah" size={36} color={Tokens.colors.gold[700]} />
        </View>
        <Text
          style={{
            fontFamily: "MerriweatherBold",
            fontSize: 28,
            color: Tokens.colors.neo.primary,
            textAlign: "center",
          }}
        >
          Jadis Premium
        </Text>
        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 15,
            color: Tokens.text.muted,
            textAlign: "center",
            paddingHorizontal: 20,
            lineHeight: 20,
          }}
        >
          Élevez votre quotidien spirituel et débloquez la totalité du coffret d'outils.
        </Text>
      </View>

      {/* Benefits list */}
      <View style={{ gap: 16 }}>
        {benefits.map((benefit, index) => (
          <NeoCard
            key={index}
            variant="soft"
            shadow="jade"
            contentStyle={{ padding: 18, flexDirection: "row", gap: 16, alignItems: "center" }}
          >
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                backgroundColor: "rgba(44,94,79,0.06)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <JadeIcon variant={benefit.icon} size={20} color={Tokens.colors.neo.primary} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 16,
                  color: Tokens.colors.neo.primary,
                }}
              >
                {benefit.title}
              </Text>
              <Text
                style={{
                  fontFamily: "InterRegular",
                  fontSize: 13,
                  color: Tokens.text.secondary,
                  lineHeight: 18,
                }}
              >
                {benefit.desc}
              </Text>
            </View>
          </NeoCard>
        ))}
      </View>

      {/* Call to action card */}
      <NeoCard
        variant="gold"
        shadow="gold"
        contentStyle={{ padding: 22, alignItems: "center", gap: 16 }}
      >
        <View style={{ alignItems: "center", gap: 4 }}>
          <Text
            style={{
              fontFamily: "InterBold",
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              color: Tokens.colors.gold[900],
            }}
          >
            Abonnement Mensuel
          </Text>
          <Text
            style={{
              fontFamily: "MerriweatherBold",
              fontSize: 32,
              color: Tokens.colors.neo.primary,
            }}
          >
            {price}
          </Text>
          <Text
            style={{
              fontFamily: "InterMedium",
              fontSize: 12,
              color: Tokens.colors.gold[900],
            }}
          >
            Sans engagement · Annulez à tout moment
          </Text>
        </View>

        {loading ? (
          <View style={{ height: 48, justifyContent: "center" }}>
            <ActivityIndicator size="small" color={Tokens.colors.neo.primary} />
          </View>
        ) : (
          <NeoButton
            title="Devenir Membre Premium"
            variant="primary"
            size="lg"
            onPress={handleSubscribe}
            style={{ width: "100%" }}
            icon={<JadeIcon variant="key" size={16} color={Tokens.colors.white} />}
          />
        )}
      </NeoCard>

      {/* Bottom action links */}
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 24 }}>
        {restoring ? (
          <ActivityIndicator size="small" color={Tokens.colors.neo.primary} />
        ) : (
          <PressableScale onPress={handleRestore}>
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 13,
                color: Tokens.colors.neo.primary,
                textDecorationLine: "underline",
              }}
            >
              Restaurer mes achats
            </Text>
          </PressableScale>
        )}
        <Text style={{ color: "rgba(1,45,29,0.15)" }}>|</Text>
        <PressableScale onPress={() => alert("Conditions Générales d'Utilisation Jadis.")}>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 13,
              color: Tokens.colors.neo.primary,
              textDecorationLine: "underline",
            }}
          >
            Conditions d'utilisation
          </Text>
        </PressableScale>
      </View>
    </ScrollView>
  );
}
