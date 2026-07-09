import React from "react";
import { View, Text } from "react-native";
import { useTokens } from "../design/useTokens";
import NeoCard from "../NeoCard";
import NeoButton from "../NeoButton";
import JadeIcon from "../JadeIcon";
import PressableScale from "../PressableScale";
import { Buddy, CommunityUser } from "../../store/communityStore";

interface BuddyCardProps {
  buddy: Buddy;
  currentUser: CommunityUser;
  onCheckIn?: () => void;
  onPress?: () => void;
  onChat?: () => void;
}

export default function BuddyCard({ buddy, currentUser, onCheckIn, onPress, onChat }: BuddyCardProps) {
  const Tokens = useTokens();
  const partner = buddy.user1.id === currentUser.id ? buddy.user2 : buddy.user1;
  const affinityLabel =
    buddy.affinity === "sameArchetype" ? "Même archetype" : "Même domaine à renforcer";

  return (
    <PressableScale onPress={onPress} disabled={!onPress} scale={0.98}>
      <NeoCard variant="green" shadow="jade" shadowSize="sm">
        <View style={{ gap: Tokens.spacing[4] }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: Tokens.spacing[4] }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: Tokens.radii.xl,
                backgroundColor: Tokens.colors.neo.surfaceCard,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: Tokens.colors.neo.primary,
              }}
            >
              <Text
                style={{
                  fontFamily: "MerriweatherBold",
                  fontSize: 24,
                  color: Tokens.colors.neo.primary,
                }}
              >
                {partner.name.charAt(0)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 11,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: Tokens.colors.gold[700],
                }}
              >
                {affinityLabel}
              </Text>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 22,
                  color: Tokens.colors.neo.primary,
                  marginTop: 2,
                }}
              >
                {partner.name}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter",
                  fontSize: 13,
                  color: Tokens.colors.neo.outline,
                  marginTop: 2,
                }}
              >
                {partner.archetype} · {partner.city}
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: Tokens.spacing[2],
                paddingHorizontal: Tokens.spacing[3],
                paddingVertical: Tokens.spacing[2],
                borderRadius: Tokens.radii.full,
                backgroundColor: Tokens.colors.neo.surfaceCard,
                borderWidth: 1.5,
                borderColor: Tokens.colors.neo.primary,
              }}
            >
              <JadeIcon variant="flame" size={16} color={Tokens.colors.neo.secondary} />
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 12,
                  color: Tokens.colors.neo.primary,
                }}
              >
                Série · {buddy.streakDays} jours
              </Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center", gap: Tokens.spacing[2] }}>
              {onChat && (
                <NeoButton
                  title="Chatter"
                  variant="gold"
                  size="sm"
                  onPress={onChat}
                  icon={<JadeIcon variant="community" size={14} color={Tokens.colors.neo.primary} />}
                />
              )}
              {onCheckIn && (
                <NeoButton
                  title="Check-in"
                  variant="primary"
                  size="sm"
                  onPress={onCheckIn}
                  icon={<JadeIcon variant="checkCircle" size={14} color={Tokens.colors.white} />}
                />
              )}
            </View>
          </View>
        </View>
      </NeoCard>
    </PressableScale>
  );
}
