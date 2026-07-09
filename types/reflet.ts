export type RefletDomain =
  | "priere"
  | "dhikr"
  | "caractere"
  | "relations"
  | "sante"
  | "intention";

export interface RefletAnswer {
  questionId: string;
  optionIndex: number;
}

export interface RefletProfile {
  scores: Record<RefletDomain, number>;
  dominant: RefletDomain;
  weaknesses: RefletDomain[];
  archetype: string;
  advice: string[];
}

export interface HabitInput {
  name: string;
  category: string;
  targetPerDay: number;
  completedToday: number;
  streak: number;
  createdAt: string;
}

export interface IntentionInput {
  category?: string;
}

export interface RefletQuestion {
  id: string;
  text: string;
  options: {
    label: string;
    scores: Partial<Record<RefletDomain, number>>;
  }[];
}

export interface ProfileHistoryEntry {
  date: string;
  profile: RefletProfile;
}
