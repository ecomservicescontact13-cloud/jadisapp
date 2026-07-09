import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";
import { useRefletStore } from "./refletStore";

import yussufImage from "../assets/cards/yussuf.png";
import bilalImage from "../assets/cards/bilal.png";
import khadijaImage from "../assets/cards/khadija.png";
import omarImage from "../assets/cards/omar.png";
import hijraImage from "../assets/cards/hijra.png";

export type CardRarity = "common" | "rare" | "epic" | "legendary";

export interface JadisCard {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  theme: "desert" | "oasis" | "garden" | "palace" | "night";
  keyCost: number;
  unlockedFeature: string;
  featureDescription: string;
  color: string;
  accentColor: string;
  quote?: string;
  /** Illustration générée pour la carte (tarot style). */
  image?: any;
  /** Rareté de la carte. */
  rarity: CardRarity;
  /** Prompt utilisé (ou à utiliser) pour générer l'illustration. */
  illustrationPrompt?: string;
}

export interface CardCollectionState {
  ownedCards: string[];
  selectedAdhan?: string;
  selectedTheme?: string;
  unlockedThemes: string[];
  unlockCard: (cardId: string, availableKeys: number, spendKeys: (amount: number) => boolean) => boolean;
  hasCard: (cardId: string) => boolean;
  setSelectedAdhan: (adhan: string) => void;
  setSelectedTheme: (theme: string) => void;
}

export const JADIS_CARDS: JadisCard[] = [
  {
    id: "yussuf",
    name: "Yussuf",
    title: "La lumière de Yussuf",
    subtitle: "La beauté intérieure qui éclaire l'exil",
    description:
      "Yussuf incarne la grâce qui demeure intacte malgré l'épreuve. Sa carte rappelle que la beauté du caractère est la plus grande des protections.",
    theme: "palace",
    keyCost: 8,
    unlockedFeature: "Thème Palais",
    featureDescription: "Un fond d'écran animé aux tons d'or et de jade.",
    color: "#2C5E4F",
    accentColor: "#D9AE52",
    quote: "La vraie richesse est celle que personne ne peut prendre.",
    image: yussufImage,
    rarity: "legendary",
  },
  {
    id: "bilal",
    name: "Bilal",
    title: "L'appel de Bilal",
    subtitle: "La constance dans l'appel",
    description:
      "Bilal était le premier muezzin de l’Islam. Sa voix rappelait la prière au moment où le monde dormait encore.",
    theme: "desert",
    keyCost: 5,
    unlockedFeature: "Adhan Fajr personnalisé",
    featureDescription: "Un nouvel appel à la prière pour ton réveil spirituel.",
    color: "#2C5E4F",
    accentColor: "#D9AE52",
    quote: "Allahu akbar, Allahu akbar...",
    rarity: "rare",
    image: bilalImage,
    illustrationPrompt:
      "A tarot-style illustration of Bilal standing on a desert dune at dawn, calling to prayer, a simple white robe, warm orange and gold sky, a small mosque silhouette in the distance, ornate green and gold border, parchment scroll with 'BILAL' at the bottom, painterly ancient Islamic art style.",
  },
  {
    id: "khadija",
    name: "Khadija",
    title: "Le soutien de Khadija",
    subtitle: "La foi qui rassure",
    description:
      "Khadija fut la première à croire. Elle rappelle que derrière chaque grande épreuve, il y a une présence aimante.",
    theme: "oasis",
    keyCost: 5,
    unlockedFeature: "Rituel du soir",
    featureDescription: "Un rituel de gratitude et de confiance avant de dormir.",
    color: "#2C5E4F",
    accentColor: "#D9AE52",
    quote: "Non, Allah ne t’abandonnera pas.",
    rarity: "rare",
    image: khadijaImage,
    illustrationPrompt:
      "A tarot-style illustration of Khadija, a dignified woman in ancient Arabian dress, standing under a palm tree near an oasis, a caravan in the background, emerald green and gold tones, ornate border, parchment scroll with 'KHADIJA' at the bottom, soft painterly light.",
  },
  {
    id: "omar",
    name: "Omar",
    title: "La force d’Omar",
    subtitle: "Du cœur dur au cœur tendre",
    description:
      "Omar passa de la force brutale à la justice douce. Sa carte invite à maîtriser son énergie pour mieux servir.",
    theme: "garden",
    keyCost: 7,
    unlockedFeature: "Mode Focus Colère",
    featureDescription: "Un exercice de respiration pour les moments de tension.",
    color: "#2C5E4F",
    accentColor: "#D9AE52",
    quote: "La force n’est pas dans la dureté du corps.",
    rarity: "epic",
    image: omarImage,
    illustrationPrompt:
      "A tarot-style illustration of Omar, a strong bearded man in early Islamic armor, kneeling in a quiet garden with a sword resting beside him, red and gold tones, ornate green border, parchment scroll with 'OMAR' at the bottom, dramatic but peaceful lighting.",
  },
  {
    id: "hijra",
    name: "Hijra",
    title: "Le passage",
    subtitle: "Quitter l’ancien pour grandir",
    description:
      "La Hijra est le voyage de la Mecque à Médine. Elle symbolise chaque choix de changement sincère.",
    theme: "desert",
    keyCost: 6,
    unlockedFeature: "Thème Hijra",
    featureDescription: "Un fond d’écran animé de dunes dorées.",
    color: "#2C5E4F",
    accentColor: "#D9AE52",
    quote: "Parfois, partir est un acte de foi.",
    rarity: "rare",
    image: hijraImage,
    illustrationPrompt:
      "A tarot-style illustration of the Hijra, a lone traveler on a camel crossing golden dunes under a crescent moon, a small city glow on the horizon, warm desert palette, ornate green and gold border, parchment scroll with 'HIJRA' at the bottom, cinematic ancient style.",
  },
  {
    id: "ibrahim",
    name: "Ibrahim",
    title: "La foi d'Ibrahim",
    subtitle: "La paix dans le feu",
    description:
      "Ibrahim a gardé un cœur pur face à l'épreuve du feu. Sa carte symbolise la résilience absolue par le Dhikr.",
    theme: "oasis",
    keyCost: 4,
    unlockedFeature: "Compteur de Dhikr",
    featureDescription: "Débloque un compteur interactif de méditation dans l'onglet Aujourd'hui.",
    color: "#2C5E4F",
    accentColor: "#D9AE52",
    quote: "Suffisant est Allah comme protecteur.",
    rarity: "epic",
  },
];

export const useCardsStore = create<CardCollectionState>()(
  persist(
    (set, get) => ({
      ownedCards: [],
      selectedAdhan: undefined,
      selectedTheme: undefined,
      unlockedThemes: [],

      unlockCard: (cardId, availableKeys, spendKeys) => {
        const card = JADIS_CARDS.find((c) => c.id === cardId);
        if (!card || get().ownedCards.includes(cardId)) return false;
        if (availableKeys < card.keyCost) return false;

        const spent = spendKeys(card.keyCost);
        if (!spent) return false;

        set((state) => ({
          ownedCards: [...state.ownedCards, cardId],
          unlockedThemes:
            card.unlockedFeature.includes("Thème")
              ? [...state.unlockedThemes, cardId]
              : state.unlockedThemes,
          selectedAdhan:
            card.id === "bilal" ? "bilal" : state.selectedAdhan,
        }));

        return true;
      },

      hasCard: (cardId) => {
        const isAdmin = useRefletStore.getState().user?.isAdmin === true;
        if (isAdmin) return true;
        return get().ownedCards.includes(cardId);
      },

      setSelectedAdhan: (adhan) => set({ selectedAdhan: adhan }),
      setSelectedTheme: (theme) => set({ selectedTheme: theme }),
    }),
    {
      name: "jadis-cards-v2",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
