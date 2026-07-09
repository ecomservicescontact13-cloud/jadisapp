import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";

export type GardenWorldId = "desert" | "oasis" | "garden";

export interface GardenWorldData {
  unlocked: boolean;
  /** Progression du monde, de 0 à 100. */
  progress: number;
  /** Récompenses déjà débloquées dans ce monde. */
  rewards: string[];
}

export const WORLD_KEY_COSTS: Record<GardenWorldId, number> = {
  desert: 0,
  oasis: 10,
  garden: 25,
};

export const WORLD_LABELS: Record<GardenWorldId, string> = {
  desert: "Désert",
  oasis: "Oasis",
  garden: "Jardin",
};

export const WORLD_SUBTITLES: Record<GardenWorldId, string> = {
  desert: "L'épreuve et la patience",
  oasis: "Un repos au milieu du chemin",
  garden: "La floraison de l'âme",
};

const DEFAULT_WORLDS: Record<GardenWorldId, GardenWorldData> = {
  desert: { unlocked: true, progress: 0, rewards: [] },
  oasis: { unlocked: false, progress: 0, rewards: [] },
  garden: { unlocked: false, progress: 0, rewards: [] },
};

interface GardenState {
  worlds: Record<GardenWorldId, GardenWorldData>;
  selectedWorld: GardenWorldId | null;

  /** Débloque un monde. Retourne false si déjà débloqué. */
  unlockWorld: (worldId: GardenWorldId) => boolean;
  /** Ajoute de la progression à un monde (0-100). */
  addProgress: (worldId: GardenWorldId, amount: number) => void;
  /** Sélectionne le monde actif (carte ou vue détaillée). */
  selectWorld: (worldId: GardenWorldId | null) => void;
  /** Débloque une récompense dans un monde. */
  unlockReward: (worldId: GardenWorldId, reward: string) => void;
  /** Réinitialise le jardin. */
  resetGarden: () => void;
}

export const useGardenStore = create<GardenState>()(
  persist(
    (set, get) => ({
      worlds: DEFAULT_WORLDS,
      selectedWorld: null,

      unlockWorld: (worldId) => {
        if (get().worlds[worldId].unlocked) return false;
        set((state) => ({
          worlds: {
            ...state.worlds,
            [worldId]: { ...state.worlds[worldId], unlocked: true },
          },
        }));
        return true;
      },

      addProgress: (worldId, amount) => {
        set((state) => {
          const current = state.worlds[worldId];
          const nextProgress = Math.min(100, Math.max(0, current.progress + amount));
          return {
            worlds: {
              ...state.worlds,
              [worldId]: { ...current, progress: nextProgress },
            },
          };
        });
      },

      selectWorld: (worldId) => {
        set({ selectedWorld: worldId });
      },

      unlockReward: (worldId, reward) => {
        set((state) => {
          const current = state.worlds[worldId];
          if (current.rewards.includes(reward)) return state;
          return {
            worlds: {
              ...state.worlds,
              [worldId]: {
                ...current,
                rewards: [...current.rewards, reward],
              },
            },
          };
        });
      },

      resetGarden: () => {
        set({ worlds: DEFAULT_WORLDS, selectedWorld: null });
      },
    }),
    {
      name: "jadis-garden",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
