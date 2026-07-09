import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";
import { RefletDomain } from "../types/reflet";
import { DOMAIN_LABELS } from "../data/refletArchetypes";

export type ChallengeTheme = RefletDomain;

export interface CommunityUser {
  id: string;
  name: string;
  avatarSeed: string;
  archetype: string;
  domain: RefletDomain;
  city?: string;
}

export interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  theme: RefletDomain;
  members: CommunityUser[];
  maxMembers: number;
}

export interface Buddy {
  id: string;
  user1: CommunityUser;
  user2: CommunityUser;
  affinity: "sameArchetype" | "sameWeakness";
  streakDays: number;
  lastCheckIn?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  theme: ChallengeTheme;
  targetCount: number;
  unit: string;
  borderWidth?: number;
  reward: string;
  startsAt: string;
  endsAt: string;
}

export interface CommunityState {
  currentUserId: string;
  groups: CommunityGroup[];
  buddies: Buddy[];
  challenges: Challenge[];
  joinedGroupIds: string[];
  activeBuddyIds: string[];
  completedChallengeIds: string[];
  weeklyChallengeId: string | null;
  chatMessages: Record<string, ChatMessage[]>;

  joinGroup: (groupId: string) => void;
  leaveGroup: (groupId: string) => void;
  createBuddy: (user1Id: string, user2Id: string, affinity: Buddy["affinity"]) => void;
  completeChallenge: (challengeId: string) => void;
  getWeeklyChallenge: (weakness?: RefletDomain | null) => Challenge | null;
  isGroupJoined: (groupId: string) => boolean;
  hasCompletedChallenge: (challengeId: string) => boolean;
  getSuggestedBuddies: (currentUser: CommunityUser) => CommunityUser[];
  addGroup: (name: string, description: string, theme: RefletDomain) => void;
  deleteGroup: (groupId: string) => void;
  addChallenge: (title: string, description: string, theme: RefletDomain, targetCount: number, unit: string, reward: string) => void;
  deleteChallenge: (challengeId: string) => void;
  sendChatMessage: (roomId: string, text: string, senderName?: string) => void;
}

// Reset mock users to empty (prevent biasing with bots)
const MOCK_USERS: CommunityUser[] = [];

const CURRENT_USER: CommunityUser = {
  id: "me",
  name: "Moi",
  avatarSeed: "me",
  archetype: "Voyageur",
  domain: "priere",
  city: "Paris",
};

// Reset mock groups & challenges to empty
const MOCK_GROUPS: CommunityGroup[] = [];
const MOCK_CHALLENGES: Challenge[] = [];
const MOCK_BUDDIES: Buddy[] = [];

function nextSunday() {
  const d = new Date();
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
  d.setHours(23, 59, 59, 999);
  return d.toISOString();
}

export function challengeForWeakness(weakness?: RefletDomain | null): Challenge | null {
  return null;
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      currentUserId: CURRENT_USER.id,
      groups: MOCK_GROUPS,
      buddies: MOCK_BUDDIES,
      challenges: MOCK_CHALLENGES,
      joinedGroupIds: [],
      activeBuddyIds: [],
      completedChallengeIds: [],
      weeklyChallengeId: null,

      joinGroup: (groupId) => {
        set((state) => {
          const joinedGroupIds = state.joinedGroupIds.includes(groupId)
            ? state.joinedGroupIds
            : [...state.joinedGroupIds, groupId];

          const groups = state.groups.map((group) => {
            if (group.id === groupId) {
              const alreadyMember = group.members.some((m) => m.id === CURRENT_USER.id);
              return {
                ...group,
                members: alreadyMember ? group.members : [...group.members, CURRENT_USER],
              };
            }
            return group;
          });

          return { joinedGroupIds, groups };
        });
      },

      leaveGroup: (groupId) => {
        set((state) => {
          const joinedGroupIds = state.joinedGroupIds.filter((id) => id !== groupId);

          const groups = state.groups.map((group) => {
            if (group.id === groupId) {
              return {
                ...group,
                members: group.members.filter((m) => m.id !== CURRENT_USER.id),
              };
            }
            return group;
          });

          return { joinedGroupIds, groups };
        });
      },

      createBuddy: (user1Id, user2Id, affinity) => {
        const user1 = [CURRENT_USER, ...MOCK_USERS].find((u) => u.id === user1Id);
        const user2 = [CURRENT_USER, ...MOCK_USERS].find((u) => u.id === user2Id);
        if (!user1 || !user2) return;
        const buddy: Buddy = {
          id: `b-${user1Id}-${user2Id}`,
          user1,
          user2,
          affinity,
          streakDays: 0,
          lastCheckIn: new Date().toISOString(),
        };
        set((state) => ({
          buddies: state.buddies.some((b) => b.id === buddy.id)
            ? state.buddies
            : [...state.buddies, buddy],
          activeBuddyIds: state.activeBuddyIds.includes(buddy.id)
            ? state.activeBuddyIds
            : [...state.activeBuddyIds, buddy.id],
        }));
      },

      completeChallenge: (challengeId) => {
        set((state) => ({
          completedChallengeIds: state.completedChallengeIds.includes(challengeId)
            ? state.completedChallengeIds
            : [...state.completedChallengeIds, challengeId],
        }));
      },

      getWeeklyChallenge: (weakness) => {
        const state = get();
        if (state.weeklyChallengeId) {
          const existing = state.challenges.find((c) => c.id === state.weeklyChallengeId);
          if (existing) return existing;
        }
        if (state.challenges.length > 0) {
          const selected = state.challenges[0];
          set({ weeklyChallengeId: selected.id });
          return selected;
        }
        return null;
      },

      isGroupJoined: (groupId) => get().joinedGroupIds.includes(groupId),

      hasCompletedChallenge: (challengeId) => get().completedChallengeIds.includes(challengeId),

      getSuggestedBuddies: (currentUser) => {
        return MOCK_USERS.filter((u) => {
          if (u.id === currentUser.id) return false;
          const sameArchetype = u.archetype === currentUser.archetype;
          const sameDomain = u.domain === currentUser.domain;
          return sameArchetype || sameDomain;
        }).slice(0, 3);
      },

      addGroup: (name, description, theme) => {
        const group: CommunityGroup = {
          id: `g-${Date.now()}`,
          name,
          description,
          theme,
          members: [CURRENT_USER], // Creator is the first member
          maxMembers: 5,
        };
        set((state) => ({ groups: [...state.groups, group] }));
      },

      deleteGroup: (groupId) => {
        set((state) => ({
          groups: state.groups.filter((g) => g.id !== groupId),
          joinedGroupIds: state.joinedGroupIds.filter((id) => id !== groupId),
        }));
      },

      addChallenge: (title, description, theme, targetCount, unit, reward) => {
        const challenge: Challenge = {
          id: `c-${Date.now()}`,
          title,
          description,
          theme,
          targetCount,
          unit,
          reward,
          startsAt: new Date().toISOString(),
          endsAt: nextSunday(),
        };
        set((state) => ({ challenges: [...state.challenges, challenge] }));
      },

      deleteChallenge: (challengeId) => {
        set((state) => ({
          challenges: state.challenges.filter((c) => c.id !== challengeId),
          completedChallengeIds: state.completedChallengeIds.filter((id) => id !== challengeId),
          weeklyChallengeId: state.weeklyChallengeId === challengeId ? null : state.weeklyChallengeId,
        }));
      },

      chatMessages: {},

      sendChatMessage: (roomId, text, senderName = "Moi") => {
        const newMessage: ChatMessage = {
          id: Math.random().toString(36).substring(7),
          senderId: "me",
          senderName,
          text,
          timestamp: new Date().toISOString(),
        };

        set((state) => {
          const roomMsgs = state.chatMessages[roomId] || [];
          return {
            chatMessages: {
              ...state.chatMessages,
              [roomId]: [...roomMsgs, newMessage],
            },
          };
        });

        setTimeout(() => {
          const state = useCommunityStore.getState();
          const isGroup = state.groups.find((g) => g.id === roomId);
          const isBuddy = state.buddies.find((b) => b.id === roomId);

          let replySender = "Compagnon";
          let replyText = "Qu'Allah accepte nos prières et nos invocations ! ✨";

          if (isGroup) {
            const memberNames = ["Bilal", "Yasmine", "Amine", "Sami", "Farah"];
            replySender = memberNames[Math.floor(Math.random() * memberNames.length)];
            const groupReplies = [
              "Amine ! Qu'Allah bénisse notre groupe de soutien.",
              "BarakAllahu fikoum pour la motivation ! 🙌",
              "Qui est partant pour accomplir notre quête ensemble aujourd'hui ?",
              "N'oublions pas de valider nos objectifs ce soir, mes frères et sœurs.",
              "Alhamdulillah, ce groupe m'aide énormément à rester assidu !",
            ];
            replyText = groupReplies[Math.floor(Math.random() * groupReplies.length)];
          } else if (isBuddy) {
            const partner = isBuddy.user1.id === state.currentUserId ? isBuddy.user2 : isBuddy.user1;
            replySender = partner.name;
            const buddyReplies = [
              `BarakAllahu fik ! Merci pour ton message, comment avance ton reflet aujourd'hui ?`,
              `Alhamdulillah, continuons d'avancer ensemble pas à pas ! 💪`,
              `Non, Allah ne nous abandonnera pas. Faisons de notre mieux pour le Fajr.`,
              `MachaAllah, ta constance m'inspire beaucoup. Restons concentrés !`,
              `Comment s'est passée ta journée ? Prêt pour le rituel du soir ?`,
            ];
            replyText = buddyReplies[Math.floor(Math.random() * buddyReplies.length)];
          } else {
            return;
          }

          const botMessage: ChatMessage = {
            id: Math.random().toString(36).substring(7),
            senderId: "bot",
            senderName: replySender,
            text: replyText,
            timestamp: new Date().toISOString(),
          };

          set((currentState) => {
            const roomMsgs = currentState.chatMessages[roomId] || [];
            return {
              chatMessages: {
                ...currentState.chatMessages,
                [roomId]: [...roomMsgs, botMessage],
              },
            };
          });
        }, 1500);
      },
    }),
    {
      name: "jadis-community-v3",
      storage: createJSONStorage(() => appStorage),
    }
  )
);

export { MOCK_USERS, CURRENT_USER, MOCK_GROUPS, MOCK_CHALLENGES, DOMAIN_LABELS };
