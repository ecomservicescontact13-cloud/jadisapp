import { type GardenWorldId } from "../../../store/gardenStore";

export interface GardenReward {
  id: string;
  label: string;
  description: string;
  icon: "flame" | "droplet" | "leaf" | "flower" | "sprout" | "localFlorist" | "star";
  progressThreshold: number;
}

export const GARDEN_REWARDS: Record<GardenWorldId, GardenReward[]> = {
  desert: [
    {
      id: "first-step",
      label: "Premier pas",
      description: "Le voyage commence par un pas dans le sable.",
      icon: "flame",
      progressThreshold: 25,
    },
    {
      id: "patient-sand",
      label: "Sable patient",
      description: "Chaque grain de patience rapproche l'oasis.",
      icon: "star",
      progressThreshold: 50,
    },
    {
      id: "desert-star",
      label: "Étoile du désert",
      description: "Même la nuit du désert porte sa lumière.",
      icon: "star",
      progressThreshold: 80,
    },
  ],
  oasis: [
    {
      id: "palm-shadow",
      label: "Ombre du palmier",
      description: "Un repos bien mérité au milieu du chemin.",
      icon: "leaf",
      progressThreshold: 25,
    },
    {
      id: "water-drop",
      label: "Goutte d'eau",
      description: "L'eau du cœur revient toujours à la source.",
      icon: "droplet",
      progressThreshold: 50,
    },
    {
      id: "green-reflection",
      label: "Reflet vert",
      description: "La constance se reflète en jardin.",
      icon: "sprout",
      progressThreshold: 80,
    },
  ],
  garden: [
    {
      id: "open-rose",
      label: "Rose ouverte",
      description: "Une graine d'intention devient fleur.",
      icon: "flower",
      progressThreshold: 25,
    },
    {
      id: "golden-butterfly",
      label: "Papillon d'or",
      description: "La transformation vient en douceur.",
      icon: "localFlorist",
      progressThreshold: 50,
    },
    {
      id: "inner-garden",
      label: "Jardin intérieur",
      description: "Le lieu de paix que tu as cultivé.",
      icon: "sprout",
      progressThreshold: 80,
    },
  ],
};
