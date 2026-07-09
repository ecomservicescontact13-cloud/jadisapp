import React from "react";
import { View, Text } from "react-native";
import { useTokens } from "../design/useTokens";
import NeoCard from "../NeoCard";
import NeoButton from "../NeoButton";
import JadeIcon from "../JadeIcon";
import PressableScale from "../PressableScale";
import { CommunityGroup, CommunityUser, DOMAIN_LABELS } from "../../store/communityStore";
import type { RefletDomain } from "../../types/reflet";

interface GroupCardProps {
  group: CommunityGroup;
  isJoined: boolean;
  currentUser: CommunityUser;
  onJoin: () => void;
  onPress?: () => void;
  onChat?: () => void;
}

function domainIcon(domain: RefletDomain) {
  switch (domain) {
    case "priere":
      return "prayer";
    case "dhikr":
      return "bookOpen";
    case "caractere":
      return "heart";
    case "relations":
      return "hands";
    case "sante":
      return "sun";
    case "intention":
      return "star";
    default:
      return "community";
  }
}

export default function GroupCard({ group, isJoined, currentUser, onJoin, onPress, onChat }: GroupCardProps) {
  const Tokens = useTokens();
  const spotsLeft = group.maxMembers - group.members.length;
  const isFull = spotsLeft <= 0;

  return (
    <PressableScale onPress={onPress} disabled={!onPress} scale={0.98}>
      <NeoCard variant="soft" shadow="jade" shadowSize="sm">
        <View style={{ gap: Tokens.spacing[3] }}>
          <View style={{ flexDirection: "row", alignItems: "flex-start", gap: Tokens.spacing[3] }}>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: Tokens.radii.lg,
                backgroundColor: Tokens.colors.neo.greenPale,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: Tokens.colors.neo.primary,
              }}
            >
              <JadeIcon variant={domainIcon(group.theme)} size={24} color={Tokens.colors.neo.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 11,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: Tokens.colors.gold[600],
                }}
              >
                {DOMAIN_LABELS[group.theme]}
              </Text>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 20,
                  color: Tokens.text.onLight,
                  marginTop: 2,
                  lineHeight: 24,
                }}
              >
                {group.name}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter",
                  fontSize: 13,
                  color: Tokens.text.muted,
                  marginTop: Tokens.spacing[1],
                  lineHeight: 19,
                }}
              >
                {group.description}
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: Tokens.spacing[1],
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: Tokens.spacing[2] }}>
              <View style={{ flexDirection: "row", marginLeft: 4 }}>
                {group.members.slice(0, 4).map((member) => (
                  <View
                    key={member.id}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor:
                        member.id === currentUser.id
                          ? Tokens.colors.neo.gold
                          : Tokens.colors.neo.greenPale,
                      borderWidth: 2,
                      borderColor: Tokens.colors.neo.surfaceCard,
                      alignItems: "center",
                      justifyContent: "center",
                      marginLeft: -10,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: "InterBold",
                        fontSize: 10,
                        color: Tokens.colors.neo.primary,
                      }}
                    >
                      {member.name.charAt(0)}
                    </Text>
                  </View>
                ))}
              </View>
              <Text
                style={{
                  fontFamily: "InterMedium",
                  fontSize: 12,
                  color: Tokens.text.muted,
                }}
              >
                {group.members.length}/{group.maxMembers} membres
              </Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center", gap: Tokens.spacing[2] }}>
              {isJoined && onChat && (
                <NeoButton
                  title="Chatter"
                  variant="gold"
                  size="sm"
                  onPress={onChat}
                  icon={<JadeIcon variant="community" size={14} color={Tokens.colors.neo.primary} />}
                />
              )}
              <NeoButton
                title={isJoined ? "Quitter" : isFull ? "Complet" : "Rejoindre"}
                variant={isJoined ? "tertiary" : "primary"}
                size="sm"
                onPress={onJoin}
                disabled={!isJoined && isFull}
                icon={
                  isJoined ? (
                    <JadeIcon variant="checkCircle" size={14} color={Tokens.colors.neo.primary} />
                  ) : (
                    <JadeIcon variant="plus" size={14} color={Tokens.colors.white} />
                  )
                }
              />
            </View>
          </View>

          {spotsLeft > 0 && spotsLeft <= 2 && !isJoined && (
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 11,
                color: Tokens.colors.neo.secondary,
                marginTop: -Tokens.spacing[1],
              }}
            >
              Plus que {spotsLeft} place{spotsLeft > 1 ? "s" : ""}
            </Text>
          )}
        </View>
      </NeoCard>
    </PressableScale>
  );
}
