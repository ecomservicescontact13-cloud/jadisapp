import { RefletQuestion } from "../types/reflet";

export const DAILY_QUIZ_QUESTIONS: RefletQuestion[] = [
  {
    id: "daily-fajr",
    text: "As-tu prié Fajr dans les temps aujourd'hui ?",
    options: [
      { label: "Oui, avec sérénité", scores: { priere: 2, intention: 1 } },
      { label: "Oui, mais en retard", scores: { priere: 1 } },
      { label: "Je l'ai manqué ou rattrapé", scores: { priere: 0, intention: 0 } },
    ],
  },
  {
    id: "daily-dhikr",
    text: "Ton dhikr d'aujourd'hui était :",
    options: [
      { label: "Régulier et conscient", scores: { dhikr: 2, intention: 1 } },
      { label: "Présent mais rapide", scores: { dhikr: 1 } },
      { label: "Absent ou oublié", scores: { dhikr: 0 } },
    ],
  },
  {
    id: "daily-colere",
    text: "Face à une contrariété aujourd'hui, tu as :",
    options: [
      { label: "Gardé ton calme", scores: { caractere: 2, relations: 1 } },
      { label: "Réagi fort puis te repris", scores: { caractere: 1 } },
      { label: "Perdu patience", scores: { caractere: 0, relations: 0 } },
    ],
  },
  {
    id: "daily-parole",
    text: "Ta parole aujourd'hui a été :",
    options: [
      { label: "Vraie et bienveillante", scores: { caractere: 2, relations: 1 } },
      { label: "Parfois inutile ou dure", scores: { caractere: 1, relations: 0 } },
      { label: "Négative ou blessante", scores: { caractere: 0, relations: 0 } },
    ],
  },
  {
    id: "daily-proches",
    text: "Avec tes proches, tu as été :",
    options: [
      { label: "Présent et doux", scores: { relations: 2 } },
      { label: "Correct mais distant", scores: { relations: 1 } },
      { label: "Tendu ou absent", scores: { relations: 0 } },
    ],
  },
  {
    id: "daily-corps",
    text: "Ton corps aujourd'hui :",
    options: [
      { label: "Bien reposé et nourri", scores: { sante: 2, intention: 1 } },
      { label: "Irrégulier mais gérable", scores: { sante: 1 } },
      { label: "Négligé", scores: { sante: 0 } },
    ],
  },
  {
    id: "daily-concentration",
    text: "Dans la prière, ton esprit était :",
    options: [
      { label: "Présent et apaisé", scores: { priere: 1, intention: 2 } },
      { label: "Parfois distrait", scores: { intention: 1 } },
      { label: "Ailleurs", scores: { intention: 0, priere: 0 } },
    ],
  },
  {
    id: "daily-niyyah",
    text: "Ton intention aujourd'hui était :",
    options: [
      { label: "Claire et rappelée", scores: { intention: 2, dhikr: 1 } },
      { label: "Vague mais présente", scores: { intention: 1 } },
      { label: "Oubliée", scores: { intention: 0 } },
    ],
  },
  {
    id: "daily-gratitude",
    text: "As-tu ressenti de la gratitude aujourd'hui ?",
    options: [
      { label: "Oui, profondément", scores: { dhikr: 1, caractere: 1, intention: 1 } },
      { label: "Un peu", scores: { dhikr: 1 } },
      { label: "Pas vraiment", scores: { intention: 0 } },
    ],
  },
  {
    id: "daily-aide",
    text: "As-tu aidé quelqu'un aujourd'hui ?",
    options: [
      { label: "Oui, concrètement", scores: { relations: 2, caractere: 1 } },
      { label: "Un petit geste", scores: { relations: 1 } },
      { label: "Pas aujourd'hui", scores: { relations: 0 } },
    ],
  },
  {
    id: "daily-sommeil",
    text: "Ton sommeil d'hier soir :",
    options: [
      { label: "Réparateur et à l'heure", scores: { sante: 2, priere: 1 } },
      { label: "Court mais suffisant", scores: { sante: 1 } },
      { label: "Très mauvais ou tardif", scores: { sante: 0, priere: 0 } },
    ],
  },
  {
    id: "daily-ecran",
    text: "Ton rapport aux écrans aujourd'hui :",
    options: [
      { label: "Maîtrisé et utile", scores: { intention: 2, caractere: 1 } },
      { label: "Un peu dissipé", scores: { intention: 1 } },
      { label: "Nocif ou chronophage", scores: { intention: 0, caractere: 0 } },
    ],
  },
];

export const REFLET_QUESTIONS: RefletQuestion[] = [
  {
    id: "fajr",
    text: "Quand sonne le Fajr, que fais-tu le plus souvent ?",
    options: [
      { label: "Je me lève et je prie dans les temps.", scores: { priere: 3, intention: 2 } },
      { label: "Je repousse une ou deux fois, mais je prie.", scores: { priere: 2 } },
      { label: "Je le manque régulièrement ou je le rattrape tard.", scores: { priere: 0, intention: 0 } },
    ],
  },
  {
    id: "dhikr",
    text: "Ton dhikr matin et soir, comment est-il ?",
    options: [
      { label: "Quotidien et conscient.", scores: { dhikr: 3, intention: 2 } },
      { label: "Parfois, en vitesse.", scores: { dhikr: 1 } },
      { label: "Rarement ou jamais.", scores: { dhikr: 0 } },
    ],
  },
  {
    id: "colere",
    text: "Face à une contrariété, ta réaction habituelle est :",
    options: [
      { label: "Je respire, je garde le silence ou je réponds calmement.", scores: { caractere: 3 } },
      { label: "Je m'énerve vite mais je m'excuse après.", scores: { caractere: 1, relations: 1 } },
      { label: "Je réplique fort, je tiens rancune.", scores: { caractere: 0, relations: 0 } },
    ],
  },
  {
    id: "relations",
    text: "Tes proches (famille, ami proche), tu les traites :",
    options: [
      { label: "Avec douceur, je prends régulièrement de leurs nouvelles.", scores: { relations: 3 } },
      { label: "Bien, mais je pourrais être plus présent.", scores: { relations: 2 } },
      { label: "Avec distance, parfois de la dureté.", scores: { relations: 0 } },
    ],
  },
  {
    id: "corps",
    text: "Ton corps (sommeil, nourriture, mouvement) :",
    options: [
      { label: "J'essaie de respecter un équilibre.", scores: { sante: 3, intention: 1 } },
      { label: "Ça dépend des semaines, c'est irrégulier.", scores: { sante: 1 } },
      { label: "Je le néglige souvent.", scores: { sante: 0 } },
    ],
  },
  {
    id: "concentration",
    text: "Pendant la prière, ton esprit est :",
    options: [
      { label: "Présent, je ressens la paix.", scores: { priere: 2, intention: 3 } },
      { label: "Parfois distrait, je ramène mon attention.", scores: { intention: 2 } },
      { label: "Ailleurs, je pense à la journée.", scores: { intention: 0, priere: 0 } },
    ],
  },
  {
    id: "parole",
    text: "Ta parole au quotidien :",
    options: [
      { label: "Vraie, bienveillante et mesurée.", scores: { caractere: 3, relations: 2 } },
      { label: "Parfois blessante ou inutile.", scores: { caractere: 1, relations: 1 } },
      { label: "Je mens ou je parle dans le dos.", scores: { caractere: 0, relations: 0 } },
    ],
  },
  {
    id: "niyyah",
    text: "En commençant ta journée, tu as :",
    options: [
      { label: "Une intention claire pour Allah.", scores: { intention: 3, dhikr: 1 } },
      { label: "Une vague idée, pas toujours formulée.", scores: { intention: 1 } },
      { label: "Je réagis juste aux événements.", scores: { intention: 0 } },
    ],
  },
];
