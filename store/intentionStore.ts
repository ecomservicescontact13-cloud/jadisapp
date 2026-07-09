import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";

export interface Intention {
  id: string;
  text: string;
  category: "character" | "worship" | "relationships" | "self";
  arabic?: string;
}

interface IntentionState {
  selectedIntention: string | null;
  customIntentions: Intention[];
  setIntention: (id: string) => void;
  addCustomIntention: (text: string, category: Intention["category"]) => void;
}

export const DEFAULT_INTENTIONS: Intention[] = [
  { id: "baisser-regard", text: "Baisser le regard", category: "character", arabic: "غض البصر" },
  { id: "parler-bien", text: "Parler avec bienveillance", category: "relationships" },
  { id: "patience", text: "Être patient en toute circonstance", category: "character", arabic: "الصبر" },
  { id: "gratitude", text: "Remplir mon cœur de gratitude", category: "self", arabic: "الشكر" },
  { id: "ecoute", text: "Écouter avant de parler", category: "relationships" },
  { id: "humilite", text: "Marcher avec humilité", category: "character", arabic: "التواضع" },
  { id: "verite", text: "Dire la vérité même quand c'est difficile", category: "character", arabic: "الصدق" },
  { id: "pardon", text: "Pardonner sans attendre des excuses", category: "relationships" },
  { id: "concentration", text: "Prier avec concentration (khouchou)", category: "worship", arabic: "الخشوع" },
  { id: "gentillesse", text: "Faire un acte de gentillesse anonyme", category: "relationships" },
  { id: "controle", text: "Maîtriser ma colère", category: "character", arabic: "الغضب" },
  { id: "remerciement", text: "Remercier mes parents", category: "relationships", arabic: "بر الوالدين" },
  { id: "intention-pure", text: "Purifier mon intention (niyyah)", category: "worship", arabic: "النية" },
  { id: "silence", text: "Observer le silence inutile", category: "self" },
  { id: "aide", text: "Aider quelqu'un sans qu'il le sache", category: "relationships" },
  { id: "moderation", text: "Manger et boire avec modération", category: "self", arabic: "الاعتدال" },
];

export const useIntentionStore = create<IntentionState>()(
  persist(
    (set) => ({
      selectedIntention: null,
      customIntentions: [],
      setIntention: (id) => set({ selectedIntention: id }),
      addCustomIntention: (text, category) => {
        const newIntention: Intention = {
          id: `custom-${Date.now()}`,
          text,
          category,
        };
        set((state) => ({
          customIntentions: [...state.customIntentions, newIntention],
          selectedIntention: newIntention.id,
        }));
      },
    }),
    {
      name: "jadis-intentions",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
