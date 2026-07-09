import React, { useMemo, useState } from "react";
import { View, Text, ScrollView, useWindowDimensions, TextInput, Pressable, Share } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "../../components/design/useTokens";
import FallingJadeBackground from "../../components/FallingJadeBackground";
import Header from "../../components/Header";
import SectionHeader from "../../components/design/SectionHeader";
import EmptyState from "../../components/design/EmptyState";
import CommunityTabs, { CommunityTab } from "../../components/community/CommunityTabs";
import GroupCard from "../../components/community/GroupCard";
import BuddyCard from "../../components/community/BuddyCard";
import ChallengeCard from "../../components/community/ChallengeCard";
import NeoButton from "../../components/NeoButton";
import JadeIcon from "../../components/JadeIcon";
import NeoCard from "../../components/NeoCard";
import CommunityChatModal from "../../components/community/CommunityChatModal";
import PremiumPaywall from "../../components/PremiumPaywall";
import { useSubscriptionStore } from "../../store/subscriptionStore";
import { useCommunityStore, CURRENT_USER, Buddy } from "../../store/communityStore";
import { useRefletStore } from "../../store/refletStore";
import { RefletDomain } from "../../types/reflet";
import HelpTooltip from "../../components/design/HelpTooltip";
import { useTutorialStore } from "../../store/tutorialStore";

function useBelieverCount() {
  return useMemo(() => {
    const start = 1247;
    const now = new Date();
    const dayOfYear = Math.floor(
      (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
    );
    return start + dayOfYear * 3 + now.getDate();
  }, []);
}

export default function CommunauteScreen() {
  const Tokens = useTokens();
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const believerCount = useBelieverCount();
  const { hasSeenCommunaute, setHasSeenCommunaute, skipAllTutorials } = useTutorialStore();

  const [activeTab, setActiveTab] = useState<CommunityTab>("groups");
  
  // Chat states
  const [chatVisible, setChatVisible] = useState(false);
  const [chatRoomId, setChatRoomId] = useState<string | null>(null);
  const [chatRoomName, setChatRoomName] = useState("");
  
  // Create group / circle local state
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupDesc, setGroupDesc] = useState("");
  const [groupTheme, setGroupTheme] = useState<RefletDomain>("priere");

  // Admin Panel states
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [challengeTitle, setChallengeTitle] = useState("");
  const [challengeDesc, setChallengeDesc] = useState("");
  const [challengeTheme, setChallengeTheme] = useState<RefletDomain>("priere");
  const [challengeTarget, setChallengeTarget] = useState("");
  const [challengeUnit, setChallengeUnit] = useState("jours");
  const [challengeReward, setChallengeReward] = useState("Badge");

  const {
    groups,
    buddies,
    challenges,
    joinedGroupIds,
    activeBuddyIds,
    completedChallengeIds,
    joinGroup,
    leaveGroup,
    createBuddy,
    completeChallenge,
    getWeeklyChallenge,
    isGroupJoined,
    hasCompletedChallenge,
    getSuggestedBuddies,
    addGroup,
    deleteGroup,
    addChallenge,
    deleteChallenge,
  } = useCommunityStore();

  const { profile, user } = useRefletStore();
  const isAdmin = user?.isAdmin === true;

  const weakness = useMemo(() => {
    if (profile?.weaknesses && profile.weaknesses.length > 0) {
      return profile.weaknesses[0];
    }
    return profile?.dominant ?? null;
  }, [profile]);

  const weeklyChallenge = useMemo(() => getWeeklyChallenge(weakness), [getWeeklyChallenge, weakness]);

  const activeBuddies = useMemo(
    () => buddies.filter((b) => activeBuddyIds.includes(b.id)),
    [buddies, activeBuddyIds]
  );

  const suggestedBuddies = useMemo(() => {
    const activeUserIds = new Set(
      activeBuddies.flatMap((b) => [b.user1.id, b.user2.id])
    );
    return getSuggestedBuddies(CURRENT_USER).filter((u) => !activeUserIds.has(u.id));
  }, [activeBuddies, getSuggestedBuddies]);

  const challengeProgress = useMemo(() => {
    if (!weeklyChallenge) return 0;
    return hasCompletedChallenge(weeklyChallenge.id) ? weeklyChallenge.targetCount : 0;
  }, [weeklyChallenge, hasCompletedChallenge]);

  const tabCounts = {
    groups: groups.length,
    buddy: activeBuddies.length + suggestedBuddies.length,
    challenges: challenges.length,
  };

  const handleCreateGroup = () => {
    if (!groupName.trim() || !groupDesc.trim()) {
      alert("Veuillez remplir tous les champs du groupe.");
      return;
    }
    addGroup(groupName.trim(), groupDesc.trim(), groupTheme);
    setGroupName("");
    setGroupDesc("");
    alert("Cercle de soutien créé avec succès !");
  };

  const handleCreateChallenge = () => {
    const targetVal = parseInt(challengeTarget);
    if (!challengeTitle.trim() || !challengeDesc.trim() || isNaN(targetVal)) {
      alert("Veuillez remplir tous les champs du défi correctement.");
      return;
    }
    addChallenge(
      challengeTitle.trim(),
      challengeDesc.trim(),
      challengeTheme,
      targetVal,
      challengeUnit.trim(),
      challengeReward.trim()
    );
    setChallengeTitle("");
    setChallengeDesc("");
    setChallengeTarget("");
    alert("Défi communautaire créé avec succès !");
  };

  const domainOptions: { key: RefletDomain; label: string }[] = [
    { key: "priere", label: "Prière" },
    { key: "dhikr", label: "Dhikr" },
    { key: "caractere", label: "Caractère" },
    { key: "relations", label: "Relations" },
    { key: "sante", label: "Santé" },
    { key: "intention", label: "Intention" },
  ];

  const renderGroupsTab = () => (
    <View style={{ gap: Tokens.spacing[4] }}>
      <SectionHeader
        overline="Cercles"
        title="Groupes de soutien"
        subtitle="Rejoins un petit cercle de 3 à 5 personnes sur le même chemin."
      />
      {groups.length === 0 ? (
        <EmptyState
          icon="community"
          title="Aucun cercle actif"
          description="Créez le tout premier cercle de soutien de la communauté Jadis !"
        />
      ) : (
        groups.map((group) => (
          <View key={group.id} style={{ position: "relative" }}>
            <GroupCard
              group={group}
              isJoined={isGroupJoined(group.id)}
              currentUser={CURRENT_USER}
              onJoin={() => {
                if (isGroupJoined(group.id)) {
                  leaveGroup(group.id);
                } else {
                  joinGroup(group.id);
                }
              }}
              onChat={() => {
                setChatRoomId(group.id);
                setChatRoomName(group.name);
                setChatVisible(true);
              }}
            />
            {isAdmin && (
              <Pressable
                onPress={() => {
                  deleteGroup(group.id);
                  alert("Groupe supprimé.");
                }}
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: "rgba(155,35,53,0.15)",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 10,
                }}
              >
                <JadeIcon variant="lock" size={14} color={Tokens.colors.rose[700]} />
              </Pressable>
            )}
          </View>
        ))
      )}

      {/* Everyone can create a circle */}
      <View style={{ marginTop: 8 }}>
        <NeoButton
          title={isCreateGroupOpen ? "Fermer la création" : "Créer un Cercle"}
          variant="secondary"
          size="md"
          onPress={() => setIsCreateGroupOpen(!isCreateGroupOpen)}
          icon={<JadeIcon variant="plus" size={14} color={Tokens.colors.neo.primary} />}
        />
        
        {isCreateGroupOpen && (
          <NeoCard variant="soft" shadow="jade" contentStyle={{ padding: 18, marginTop: 12, gap: 12 }}>
            <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 16, color: Tokens.colors.neo.primary }}>
              Nouveau cercle de soutien
            </Text>
            
            <View style={{ gap: 6 }}>
              <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: Tokens.text.muted }}>
                Nom du cercle
              </Text>
              <TextInput
                value={groupName}
                onChangeText={setGroupName}
                placeholder="Ex: Prière de l'Aube en commun"
                placeholderTextColor="rgba(1,45,29,0.4)"
                style={{
                  backgroundColor: "rgba(1,45,29,0.04)",
                  borderRadius: 12,
                  padding: 10,
                  color: Tokens.text.primary,
                  fontFamily: "Inter",
                  fontSize: 14,
                  borderWidth: 1,
                  borderColor: "rgba(1,45,29,0.08)",
                }}
              />
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: Tokens.text.muted }}>
                Description
              </Text>
              <TextInput
                value={groupDesc}
                onChangeText={setGroupDesc}
                placeholder="Objectif du groupe..."
                placeholderTextColor="rgba(1,45,29,0.4)"
                style={{
                  backgroundColor: "rgba(1,45,29,0.04)",
                  borderRadius: 12,
                  padding: 10,
                  color: Tokens.text.primary,
                  fontFamily: "Inter",
                  fontSize: 14,
                  borderWidth: 1,
                  borderColor: "rgba(1,45,29,0.08)",
                }}
              />
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ fontFamily: "InterSemiBold", fontSize: 12, color: Tokens.text.muted }}>
                Thème principal
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {domainOptions.map((domain) => (
                  <Pressable
                    key={domain.key}
                    onPress={() => setGroupTheme(domain.key)}
                    style={{
                      paddingVertical: 6,
                      paddingHorizontal: 12,
                      borderRadius: 12,
                      backgroundColor: groupTheme === domain.key ? Tokens.colors.neo.primary : "rgba(1,45,29,0.05)",
                    }}
                  >
                    <Text style={{ fontFamily: "InterMedium", fontSize: 12, color: groupTheme === domain.key ? "#FFFFFF" : Tokens.colors.neo.primary }}>
                      {domain.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <NeoButton
              title="Valider la création"
              variant="primary"
              size="md"
              onPress={() => {
                handleCreateGroup();
                setIsCreateGroupOpen(false);
              }}
              style={{ marginTop: 8 }}
            />
          </NeoCard>
        )}
      </View>
    </View>
  );

  const renderBuddyTab = () => (
    <View style={{ gap: Tokens.spacing[4] }}>
      <SectionHeader
        overline="Duos"
        title="Ton buddy de chemin"
        subtitle="Un compagnon du même profil Reflet pour avancer ensemble."
      />

      {activeBuddies.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Pas encore de buddy"
          description="Trouve une sœur ou un frère du même archetype pour t'encourager chaque jour."
          actionLabel="Voir les suggestions"
          onAction={() => setActiveTab("buddy")}
        />
      ) : (
        activeBuddies.map((buddy) => {
          const partner = buddy.user1.id === CURRENT_USER.id ? buddy.user2 : buddy.user1;
          return (
            <BuddyCard
              key={buddy.id}
              buddy={buddy}
              currentUser={CURRENT_USER}
              onCheckIn={() => {}}
              onChat={() => {
                setChatRoomId(buddy.id);
                setChatRoomName(partner.name);
                setChatVisible(true);
              }}
            />
          );
        })
      )}

      {suggestedBuddies.length > 0 && (
        <View style={{ gap: Tokens.spacing[3], marginTop: Tokens.spacing[2] }}>
          <Text
            style={{
              fontFamily: "InterSemiBold",
              fontSize: 12,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: Tokens.colors.gold[600],
            }}
          >
            Suggestions
          </Text>
          {suggestedBuddies.map((user) => {
            const affinity: Buddy["affinity"] =
              user.archetype === CURRENT_USER.archetype ? "sameArchetype" : "sameWeakness";
            return (
              <BuddyCard
                key={user.id}
                buddy={{
                  id: `suggest-${user.id}`,
                  user1: CURRENT_USER,
                  user2: user,
                  affinity,
                  streakDays: 0,
                }}
                currentUser={CURRENT_USER}
                onCheckIn={() => createBuddy(CURRENT_USER.id, user.id, affinity)}
              />
            );
          })}
        </View>
      )}
    </View>
  );

  const renderChallengesTab = () => (
    <View style={{ gap: Tokens.spacing[4] }}>
      <SectionHeader
        overline="Défis"
        title="Défi communautaire"
        subtitle="Releve le défi de la semaine, inspiré par les tendances du Reflet."
      />

      {weeklyChallenge && (
        <View style={{ position: "relative" }}>
          <ChallengeCard
            challenge={weeklyChallenge}
            progress={challengeProgress}
            isCompleted={hasCompletedChallenge(weeklyChallenge.id)}
            onComplete={() => completeChallenge(weeklyChallenge.id)}
          />
          {isAdmin && (
            <Pressable
              onPress={() => {
                deleteChallenge(weeklyChallenge.id);
                alert("Défi supprimé.");
              }}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: "rgba(155,35,53,0.15)",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
              }}
            >
              <JadeIcon variant="lock" size={14} color={Tokens.colors.rose[700]} />
            </Pressable>
          )}
        </View>
      )}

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
          Autres défis
        </Text>
        {challenges.length === 0 ? (
          <EmptyState
            icon="star"
            title="Aucun défi"
            description="De nouveaux défis communautaires seront bientôt disponibles."
          />
        ) : (
          challenges
            .filter((c) => !weeklyChallenge || c.id !== weeklyChallenge.id)
            .map((challenge) => (
              <View key={challenge.id} style={{ position: "relative" }}>
                <ChallengeCard
                  challenge={challenge}
                  progress={hasCompletedChallenge(challenge.id) ? challenge.targetCount : 0}
                  isCompleted={hasCompletedChallenge(challenge.id)}
                  onComplete={() => completeChallenge(challenge.id)}
                />
                {isAdmin && (
                  <Pressable
                    onPress={() => {
                      deleteChallenge(challenge.id);
                      alert("Défi supprimé.");
                    }}
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      backgroundColor: "rgba(155,35,53,0.15)",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 10,
                    }}
                  >
                    <JadeIcon variant="lock" size={14} color={Tokens.colors.rose[700]} />
                  </Pressable>
                )}
              </View>
            ))
        )}
      </View>
    </View>
  );

  const { isPremium } = useSubscriptionStore();
  const hasPremiumAccess = isPremium || isAdmin;

  if (!hasPremiumAccess) {
    return (
      <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
        <FallingJadeBackground />
        <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
          <Header title="Communauté" />
          <PremiumPaywall />
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
      <FallingJadeBackground />
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <Header title="Communauté" />
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: compact ? 16 : 20, paddingBottom: 160, gap: 28 }}
          showsVerticalScrollIndicator={false}
        >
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
              Oumma
            </Text>
            <Text
              style={{
                fontFamily: "MerriweatherSemiBold",
                fontSize: 26,
                color: Tokens.text.primary,
              }}
            >
              Grandir ensemble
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
              Une communauté douce, sans jugement, pour cheminer vers la sérénité.
            </Text>
          </View>

          {/* Admin Control Dashboard */}
          {isAdmin && (
            <View style={{ backgroundColor: "rgba(217,174,82,0.06)", borderWidth: 1.5, borderColor: Tokens.colors.neo.gold, borderRadius: 24, padding: 18, ...Tokens.shadows.neoGold }}>
              <Pressable
                onPress={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
                style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <JadeIcon variant="miftah" size={18} color={Tokens.colors.gold[700]} />
                  <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 16, color: Tokens.colors.gold[700] }}>
                    Panneau d'administration
                  </Text>
                </View>
                <View style={{ transform: [{ rotate: isAdminPanelOpen ? "270deg" : "90deg" }] }}>
                  <JadeIcon variant="arrow" size={16} color={Tokens.colors.gold[700]} />
                </View>
              </Pressable>

              {isAdminPanelOpen && (
                <View style={{ marginTop: 16, borderTopWidth: 1, borderTopColor: "rgba(217,174,82,0.15)", paddingTop: 16, gap: 20 }}>
                  {/* Create Challenge Form */}
                  <View style={{ gap: 8 }}>
                    <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, color: Tokens.colors.neo.primary }}>
                      Créer un défi communautaire
                    </Text>
                    <TextInput
                      style={{
                        height: 42,
                        borderRadius: 10,
                        borderWidth: 1.5,
                        borderColor: "rgba(1,45,29,0.15)",
                        backgroundColor: "#FFFFFF",
                        paddingHorizontal: 12,
                        fontFamily: "Inter",
                        fontSize: 13,
                      }}
                      placeholder="Titre du défi..."
                      value={challengeTitle}
                      onChangeText={setChallengeTitle}
                    />
                    <TextInput
                      style={{
                        height: 42,
                        borderRadius: 10,
                        borderWidth: 1.5,
                        borderColor: "rgba(1,45,29,0.15)",
                        backgroundColor: "#FFFFFF",
                        paddingHorizontal: 12,
                        fontFamily: "Inter",
                        fontSize: 13,
                      }}
                      placeholder="Description du défi..."
                      value={challengeDesc}
                      onChangeText={setChallengeDesc}
                    />
                    <View style={{ flexDirection: "row", gap: 10 }}>
                      <TextInput
                        style={{
                          flex: 1,
                          height: 42,
                          borderRadius: 10,
                          borderWidth: 1.5,
                          borderColor: "rgba(1,45,29,0.15)",
                          backgroundColor: "#FFFFFF",
                          paddingHorizontal: 12,
                          fontFamily: "Inter",
                          fontSize: 13,
                        }}
                        placeholder="Objectif (nb)..."
                        keyboardType="numeric"
                        value={challengeTarget}
                        onChangeText={setChallengeTarget}
                      />
                      <TextInput
                        style={{
                          flex: 1,
                          height: 42,
                          borderRadius: 10,
                          borderWidth: 1.5,
                          borderColor: "rgba(1,45,29,0.15)",
                          backgroundColor: "#FFFFFF",
                          paddingHorizontal: 12,
                          fontFamily: "Inter",
                          fontSize: 13,
                        }}
                        placeholder="Unité (ex. jours)..."
                        value={challengeUnit}
                        onChangeText={setChallengeUnit}
                      />
                    </View>
                    <TextInput
                      style={{
                        height: 42,
                        borderRadius: 10,
                        borderWidth: 1.5,
                        borderColor: "rgba(1,45,29,0.15)",
                        backgroundColor: "#FFFFFF",
                        paddingHorizontal: 12,
                        fontFamily: "Inter",
                        fontSize: 13,
                      }}
                      placeholder="Récompense (ex. Badge Aube)..."
                      value={challengeReward}
                      onChangeText={setChallengeReward}
                    />
                    
                    {/* Theme selector */}
                    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                      {domainOptions.map((opt) => {
                        const isSelected = challengeTheme === opt.key;
                        return (
                          <Pressable
                            key={opt.key}
                            onPress={() => setChallengeTheme(opt.key)}
                            style={{
                              paddingVertical: 6,
                              paddingHorizontal: 10,
                              borderRadius: 12,
                              backgroundColor: isSelected ? Tokens.colors.neo.primary : "rgba(1,45,29,0.05)",
                            }}
                          >
                            <Text style={{ fontFamily: "InterSemiBold", fontSize: 11, color: isSelected ? "#FFFFFF" : Tokens.colors.neo.primary }}>
                              {opt.label}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>

                    <NeoButton variant="primary" size="md" onPress={handleCreateChallenge} style={{ marginTop: 6 }}>
                      Ajouter le défi
                    </NeoButton>
                  </View>
                </View>
              )}
            </View>
          )}

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: Tokens.spacing[3],
              paddingHorizontal: Tokens.spacing[4],
              paddingVertical: Tokens.spacing[3],
              borderRadius: Tokens.radii.full,
              backgroundColor: Tokens.colors.neo.surfaceCard,
              borderWidth: 1.5,
              borderColor: Tokens.border.light,
              alignSelf: "flex-start",
            }}
          >
            <JadeIcon variant="community" size={20} color={Tokens.colors.neo.primary} />
            <Text
              style={{
                fontFamily: "InterSemiBold",
                fontSize: 13,
                color: Tokens.text.primary,
              }}
            >
              {believerCount.toLocaleString("fr-FR")} sœurs et frères en chemin
            </Text>
          </View>

          <CommunityTabs activeTab={activeTab} onChange={setActiveTab} counts={tabCounts} />

          {activeTab === "groups" && renderGroupsTab()}
          {activeTab === "buddy" && renderBuddyTab()}
          {activeTab === "challenges" && renderChallengesTab()}

          <View style={{ gap: Tokens.spacing[4], marginTop: Tokens.spacing[2] }}>
            <SectionHeader
              overline="Partager"
              title="Inviter un proche"
              subtitle="Parcourir le chemin avec quelqu'un que tu connais."
            />
            <NeoButton
              title="Inviter"
              variant="green"
              size="lg"
              icon={<JadeIcon variant="send" size={18} color={Tokens.colors.neo.primary} />}
              onPress={async () => {
                try {
                  await Share.share({
                    message: "Rejoins-moi sur Jadis, l'application de développement personnel et spirituel islamique : https://jadis.app",
                  });
                } catch (error) {
                  console.error("Erreur de partage :", error);
                }
              }}
            />
          </View>
        </ScrollView>
        <CommunityChatModal
          visible={chatVisible}
          onClose={() => setChatVisible(false)}
          roomId={chatRoomId}
          roomName={chatRoomName}
        />
        <HelpTooltip
          visible={hasPremiumAccess && !hasSeenCommunaute}
          title="L'Oumma Jadis"
          description="Félicitations, tu as terminé le guide de l'application ! C'est ici que tu peux rejoindre de petits groupes de soutien de 3 à 5 personnes sur les mêmes thèmes que toi, ou trouver un 'Buddy' du même archetype pour cheminer ensemble."
          stepText="5/5"
          icon="community"
          colorTheme="jade"
          onNext={() => {
            setHasSeenCommunaute(true);
          }}
          onDismiss={skipAllTutorials}
        />
      </SafeAreaView>
    </View>
  );
}
