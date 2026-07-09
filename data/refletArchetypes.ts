import { RefletDomain } from "../types/reflet";

export const DOMAINS: RefletDomain[] = [
  "priere",
  "dhikr",
  "caractere",
  "relations",
  "sante",
  "intention",
];

export const DOMAIN_LABELS: Record<RefletDomain, string> = {
  priere: "Prière",
  dhikr: "Dhikr & Lecture",
  caractere: "Caractère",
  relations: "Relations",
  sante: "Corps & Énergie",
  intention: "Intention & Focalisation",
};

export const ARCHETYPES: Record<RefletDomain, { name: string; advice: string[] }> = {
  priere: {
    name: "L'Inconstant",
    advice: [
      "Fixe une alarme 10 min avant le Fajr et prépare ta tenue de prière la veille.",
      "Commence par garder un seul jour sans retard, puis enchaîne.",
    ],
  },
  dhikr: {
    name: "L'Oublié",
    advice: [
      "Accroche le dhikr du matin à un geste existant (brossage de dents).",
      "Mémorise trois phrases : subhanAllah, alhamdulillah, Allahu akbar.",
    ],
  },
  caractere: {
    name: "L'Emporté",
    advice: [
      "Avant de répondre, fais 3 respirations et dis 'a'udhu billah'.",
      "Chaque soir, note un moment où tu as maîtrisé ton ego.",
    ],
  },
  relations: {
    name: "L'Isolé",
    advice: [
      "Envoie un message ou fais un appel à un proche aujourd'hui.",
      "Pratique le sourire sincère et la question 'comment vas-tu ?'.",
    ],
  },
  sante: {
    name: "Le Négligé",
    advice: [
      "Coucher ton téléphone 30 min avant le sommeil améliore tout le reste.",
      "Marche 10 minutes après chaque repas principal.",
    ],
  },
  intention: {
    name: "Le Distrait",
    advice: [
      "Écris ton intention du jour sur un post-it visible.",
      "Avant chaque action importante, demande-toi : 'pour qui je fais cela ?'",
    ],
  },
};
