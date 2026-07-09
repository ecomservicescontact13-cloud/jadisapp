export type GardenTheme = "desert" | "oasis" | "garden";

export type LessonCategory = "psychology" | "islamic";

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  category: LessonCategory;
  order: number;
  title: string;
  subtitle: string;
  durationMinutes: number;
  keyReward: number;
  content: {
    blocks: LessonBlock[];
  };
  quiz: QuizQuestion[];
}

export type LessonBlock =
  | { type: "section"; title: string }
  | { type: "lead"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "insight"; text: string }
  | { type: "story"; text: string }
  | { type: "reflection"; text: string }
  | { type: "takeaway"; items: string[] };

export interface LessonProgress {
  lessonId: string;
  readAt: string;
  quizScore: number;
  maxScore: number;
  keysEarned: number;
  completedAt: string | null;
}

export const WORLD_UNLOCK_REQUIREMENTS: Record<Exclude<GardenTheme, "desert">, number> = {
  oasis: 1,
  garden: 3,
};

export const LESSONS: Lesson[] = [
  {
    id: "personality",
    category: "psychology",
    order: 1,
    title: "La Personnalité, l'Identité et le Cerveau",
    subtitle: "Comprendre la plasticité de notre identité à travers la science et la spiritualité.",
    durationMinutes: 6,
    keyReward: 5,
    content: {
      blocks: [
        {
          type: "section",
          title: "1. Les fondements biologiques : Gènes et Big Five",
        },
        {
          type: "lead",
          text: "Longtemps, la personnalité a été perçue comme un bloc de granit figé dès l'enfance. Or, les neurosciences et la psychologie moderne nous démontrent que notre identité est une construction dynamique. Nous ne sommes pas \"juste\" notre cerveau, mais un cerveau incarné dans un corps et un contexte social.",
        },
        {
          type: "paragraph",
          text: "Notre personnalité possède des racines génétiques indéniables. Le modèle le plus reconnu par la science est celui des 'Big Five' (les cinq grands traits) : L'Ouverture à l'expérience (curiosité vs prudence), La Conscienciosité (organisation vs spontanéité), L'Extraversion (sociabilité vs réserve), L'Agréabilité (empathie vs détachement) et Le Névrosisme (sensibilité aux menaces vs calme). Cependant, comme le souligne le médecin Gabor Maté : 'Les gènes peuvent prédisposer, mais ils ne prédéterminent pas'. C'est notre environnement et nos choix qui modulent l'activation de nos gènes.",
        },
        {
          type: "section",
          title: "2. L'illusion du 'Vrai Moi' et les 'Selfs Sociaux'",
        },
        {
          type: "paragraph",
          text: "Le neuroscientifique Albert Moukheiber critique la vision d'une identité stable et monolithique. En réalité, nous possédons plusieurs identités appelées 'selfs sociaux' qui s'activent selon le contexte. Une personne peut être très extravertie avec ses amis, mais souffrir d'anxiété sociale en famille ou au travail. La cognition incarnée montre qu'il n'y a pas de 'vrai moi' isolé : nos contraintes, les personnes qui nous entourent, et même notre état de fatigue physique modulent en permanence notre comportement.",
        },
        {
          type: "section",
          title: "3. La Personnalité au prisme du 'Mindset' et de la Cognition",
        },
        {
          type: "paragraph",
          text: "La psychologue Carol Dweck a démontré que notre personnalité est profondément modelée par nos croyances sur nous-mêmes. Elle distingue l'état d'esprit fixe (Fixed Mindset) — croire que nos traits sont figés — de l'état d'esprit de croissance (Growth Mindset) — croire que l'on peut s'améliorer par l'effort et la neuroplasticité. L'échec devient alors une information pour apprendre plutôt qu'une menace identitaire.",
        },
        {
          type: "paragraph",
          text: "De plus, Daniel Kahneman explique que notre pensée fonctionne à deux vitesses : le Système 1 (rapide, automatique, intuitif et émotionnel) et le Système 2 (lent, analytique, demandant un effort). Une grande partie de notre 'impulsivité' ou 'réactivité' n'est que la domination automatique du Système 1. Le changement de personnalité nécessite d'activer le Système 2 pour observer et modifier ces automatismes.",
        },
        {
          type: "insight",
          text: "Le raisonnement motivé : sur les sujets qui touchent notre ego, notre cerveau agit comme un 'avocat' qui tord les preuves pour nous donner raison (biais de confirmation), plutôt que comme un 'détective' cherchant la vérité objective.",
        },
        {
          type: "section",
          title: "4. Transformer son Identité par l'Action et la Spiritualité",
        },
        {
          type: "paragraph",
          text: "Pour l'expert en habitudes James Clear, le véritable changement de comportement est un changement d'identité. Le but n'est pas de lire un livre, mais de devenir un lecteur. Chaque action est un vote pour la personne que vous voulez être (repeated beingness). Pour changer, repensez votre environnement pour rendre les mauvaises habitudes impossibles et les bonnes inévitables.",
        },
        {
          type: "paragraph",
          text: "Dans la foi islamique, le changement de personnalité s'aligne sur la Mouraqaba (vigilance active du cœur) et l'unification des 'selfs sociaux' autour d'une seule intention pure (Niyyah) dirigée vers Dieu. C'est le 'Glow Up' spirituel : pratiquer l'humilité épistémique pour penser contre son propre cerveau en s'appuyant sur des personnes de confiance.",
        },
        {
          type: "takeaway",
          items: [
            "La personnalité n'est pas figée, elle est modulée par le contexte et la neuroplasticité.",
            "Chaque habitude est un vote pour l'identité que nous souhaitons incarner.",
            "L'alignement spirituel unifie nos identités sociales multiples sous une intention (Niyyah) pure.",
          ],
        },
      ],
    },
    quiz: [
      {
        id: "q1",
        text: "Selon la théorie de la cognition incarnée, la personnalité est-elle uniquement le produit du cerveau ?",
        options: [
          "Oui, tout se trouve dans les connexions neuronales.",
          "Non, elle est le produit d'un cerveau dans un corps, au sein d'un contexte social.",
          "Non, elle est uniquement déterminée par l'ADN."
        ],
        correctIndex: 1,
        explanation: "La cognition incarnée postule que le cerveau n'est pas isolé : il interagit continuellement avec le corps et l'environnement physique et social pour produire notre expérience.",
      },
      {
        id: "q2",
        text: "Quel est le trait de personnalité (des Big Five) biologiquement lié à une hypersensibilité de l'amygdale ?",
        options: [
          "L'Ouverture à l'expérience",
          "L'Extraversion",
          "Le Névrosisme (Sensibilité aux menaces / Anxiété)"
        ],
        correctIndex: 2,
        explanation: "Le névrosisme correspond à la sensibilité émotionnelle face aux menaces et à l'incertitude. Scientifiquement, il est lié à une activité plus vive de l'amygdale.",
      },
      {
        id: "q3",
        text: "Qu'est-ce que le 'raisonnement motivé' selon Albert Moukheiber ?",
        options: [
          "Agir comme un détective pour trouver la vérité objective.",
          "Agir comme un avocat qui réorganise les preuves pour confirmer ce qu'il croit déjà.",
          "Prendre des décisions basées uniquement sur des calculs mathématiques."
        ],
        correctIndex: 1,
        explanation: "Le raisonnement motivé est un biais cognitif où le cerveau cherche à défendre une croyance préexistante (l'avocat) plutôt qu'à analyser les faits de manière neutre (le détective).",
      },
      {
        id: "q4",
        text: "Une personne face à un échec se dit : 'Je suis nul, je n'y arriverai jamais'. De quel état d'esprit fait-elle preuve ?",
        options: [
          "Un état d'esprit de croissance (Growth Mindset).",
          "Un état d'esprit fixe (Fixed Mindset).",
          "Une dissonance cognitive."
        ],
        correctIndex: 1,
        explanation: "L'état d'esprit fixe considère que l'intelligence et la personnalité sont gravées dans le marbre, transformant l'échec en condamnation identitaire.",
      },
      {
        id: "q5",
        text: "Comment Daniel Kahneman décrit-il le 'Système 1' de notre cerveau ?",
        options: [
          "Lent, analytique et demandant beaucoup d'énergie.",
          "Rapide, automatique, intuitif et émotionnel.",
          "Le système responsable uniquement de la digestion."
        ],
        correctIndex: 1,
        explanation: "Le Système 1 gère les pensées rapides, instinctives et subconscientes, tandis que le Système 2 s'occupe de la réflexion lente et rationnelle.",
      },
      {
        id: "q6",
        text: "Selon James Clear, quel est le moyen le plus puissant pour transformer sa personnalité et ses habitudes durablement ?",
        options: [
          "Se concentrer sur les résultats à atteindre.",
          "Se concentrer sur l'identité (devenir le type de personne qui fait ces actions).",
          "Avoir beaucoup de volonté."
        ],
        correctIndex: 1,
        explanation: "James Clear explique que le changement durable d'habitudes provient d'un changement d'identité profond : vos actions ne sont que des preuves répétées de qui vous croyez être.",
      },
      {
        id: "q7",
        text: "Dans une approche d'éthique spirituelle, comment lutter contre l'arrogance de ses propres certitudes ?",
        options: [
          "En s'isolant pour méditer seul.",
          "En pratiquant l'humilité épistémique et en acceptant les conseils de personnes de confiance.",
          "En lisant plus de livres sur le développement personnel."
        ],
        correctIndex: 1,
        explanation: "L'humilité épistémique consiste à reconnaître les limites de son savoir et à s'appuyer sur la guidance de personnes bienveillantes pour contourner ses propres angles morts cognitifs.",
      },
    ],
  },
  {
    id: "emotions",
    category: "psychology",
    order: 2,
    title: "Comprendre ses Émotions et le Cerveau",
    subtitle: "Maîtriser le détournement de l'amygdale grâce à la granulation émotionnelle.",
    durationMinutes: 5,
    keyReward: 5,
    content: {
      blocks: [
        {
          type: "section",
          title: "1. La Théorie des Émotions Construites",
        },
        {
          type: "lead",
          text: "Les émotions ne sont pas des réactions automatiques gravées dans notre cerveau, mais des prédictions construites à partir de nos expériences passées. Cette leçon explore comment réguler nos tempêtes intérieures grâce aux dernières découvertes en neurosciences et à la vigilance spirituelle.",
        },
        {
          type: "paragraph",
          text: "La neuroscientifique Lisa Feldman Barrett a révolutionné notre compréhension en démontrant que le cerveau ne possède pas de circuits d'émotions prédéterminés. Au lieu de cela, le cerveau effectue une 'construction prédictive' : il prend les signaux corporels (interception) et les interprète en fonction du contexte et de nos souvenirs passés pour donner du sens à nos sensations.",
        },
        {
          type: "section",
          title: "2. Le Détournement de l'Amygdale (Amygdala Hijack)",
        },
        {
          type: "paragraph",
          text: "Le psychologue Daniel Goleman a popularisé le concept de 'détournement de l'amygdale'. Face à une menace perçue (physique ou sociale comme le rejet), l'amygdale réagit en quelques millisecondes, court-circuitant le cortex préfrontal (le siège de la logique). C'est la réaction de survie (combat, fuite ou paralysie), qui nous pousse à des réactions impulsives du Système 1 que nous regrettons sous le coup de la colère ou de la peur.",
        },
        {
          type: "section",
          title: "3. La Granulation Émotionnelle : Nommer pour Apprivoiser",
        },
        {
          type: "paragraph",
          text: "Plus votre vocabulaire émotionnel est précis, mieux votre cerveau peut réguler son budget énergétique. Passer de 'je me sens mal' à 'je ressens de la frustration mêlée de fatigue' s'appelle la granulation émotionnelle. Les neurosciences montrent que poser un mot précis sur une émotion (affect labeling) réduit instantanément l'activité de l'amygdale et réactive le cortex préfrontal.",
        },
        {
          type: "section",
          title: "4. La Vigilance Spirituelle et l'Accueil de l'Émotion",
        },
        {
          type: "paragraph",
          text: "Dans la tradition spirituelle, l'émotion n'est ni à refouler ni à suivre aveuglément. Elle est accueillie comme un visiteur passager, un indicateur d'un besoin intérieur. La pratique de la 'Mouraqaba' (observation consciente) permet de créer un espace de pause salutaire entre le stimulus et la réponse, nous libérant du pilote automatique pour répondre avec sagesse et équanimité.",
        },
        {
          type: "takeaway",
          items: [
            "Le cerveau construit les émotions en prédisant le sens des signaux de notre corps.",
            "Nommer précisément une émotion (granulation émotionnelle) calme l'amygdale et redonne le contrôle à la raison.",
            "La Mouraqaba permet d'observer l'émotion sans s'y identifier, créant l'espace nécessaire à une réponse réfléchie.",
          ],
        },
      ],
    },
    quiz: [
      {
        id: "q1",
        text: "Qui a formulé la 'Théorie des Émotions Construites' démontrant que le cerveau prédit nos émotions ?",
        options: [
          "Daniel Goleman",
          "Lisa Feldman Barrett",
          "Carol Dweck"
        ],
        correctIndex: 1,
        explanation: "Lisa Feldman Barrett a démontré que les émotions ne sont pas innées mais construites par le cerveau via des processus prédictifs.",
      },
      {
        id: "q2",
        text: "Qu'est-ce que le 'détournement de l'amygdale' (Amygdala Hijack) ?",
        options: [
          "Un blocage de la mémoire à long terme.",
          "Une réaction émotionnelle ultra-rapide qui court-circuite la réflexion logique.",
          "Une augmentation de la créativité sous stress."
        ],
        correctIndex: 1,
        explanation: "L'amygdale réagit instantanément aux menaces perçues, court-circuitant le cortex préfrontal rationnel.",
      },
      {
        id: "q3",
        text: "Comment s'appelle la capacité à nommer ses émotions avec une grande précision ?",
        options: [
          "L'extraversion",
          "La granulation émotionnelle",
          "Le raisonnement motivé"
        ],
        correctIndex: 1,
        explanation: "La granulation émotionnelle est la précision avec laquelle on identifie et nomme des états émotionnels spécifiques.",
      },
      {
        id: "q4",
        text: "Quel est l'effet neurologique d'associer un mot précis à une émotion douloureuse (affect labeling) ?",
        options: [
          "Cela augmente l'anxiété.",
          "Cela diminue l'activité de l'amygdale et apaise le système nerveux.",
          "Cela n'a aucun effet mesurable."
        ],
        correctIndex: 1,
        explanation: "Mettre des mots sur les émotions active le cortex préfrontal et diminue l'excitation de l'amygdale.",
      },
      {
        id: "q5",
        text: "Sur le plan spirituel, la Mouraqaba aide à réguler les émotions en :",
        options: [
          "Refoulant complètement toute colère ou tristesse.",
          "Devenant un observateur conscient de ses états intérieurs sans s'y identifier.",
          "Laissant libre cours à toutes ses impulsions."
        ],
        correctIndex: 2,
        explanation: "La Mouraqaba entraîne l'esprit à observer calmement les pensées et émotions comme des phénomènes passagers, évitant les réactions impulsives.",
      },
    ],
  },
  {
    id: "foi-racine",
    category: "islamic",
    order: 3,
    title: "La Foi comme Racine : Science & Spiritualité",
    subtitle: "Comment la connexion spirituelle transforme notre cerveau et notre physiologie.",
    durationMinutes: 5,
    keyReward: 5,
    content: {
      blocks: [
        {
          type: "section",
          title: "1. La Neurobiologie de la Prière et du Dhikr",
        },
        {
          type: "lead",
          text: "La foi n'est pas seulement une adhésion intellectuelle ou un ensemble de rituels. C'est une force biologique et psychologique mesurable qui transforme la structure même de notre cerveau et de notre système nerveux.",
        },
        {
          type: "paragraph",
          text: "Les recherches en neurothéologie (l'étude des liens entre le cerveau et la religion), menées notamment par le Dr Andrew Newberg, montrent que la prière régulière et la méditation profonde modifient l'activité cérébrale. On observe une augmentation de la densité de matière grise dans le cortex préfrontal (associé à l'attention et à la régulation émotionnelle) et une baisse d'activité dans le lobe pariétal (qui gère notre sens de l'orientation spatiale et de la séparation du soi), créant un sentiment d'unité et de paix profonde.",
        },
        {
          type: "section",
          title: "2. Le Système Parasympathique et la Sakina",
        },
        {
          type: "paragraph",
          text: "La prière rituelle (Salat) et le souvenir de Dieu (Dhikr) activent le système nerveux parasympathique via le nerf vague. Cela réduit instantanément le rythme cardiaque, abaisse la tension artérielle et diminue la production de cortisol (l'hormone du stress). Cet état de calme physiologique correspond exactement à la 'Sakina' mentionnée dans le Coran, une paix intérieure descendue dans le cœur des croyants.",
        },
        {
          type: "section",
          title: "3. La Fitrah : Notre Câblage Cognitif pour la Connexion",
        },
        {
          type: "paragraph",
          text: "Les sciences cognitives des religions suggèrent que l'esprit humain possède une prédisposition naturelle à percevoir une intention et un Créateur derrière l'ordre de l'univers. C'est ce que la théologie islamique appelle la Fitrah (la nature primordiale). La foi n'est pas une anomalie cognitive, mais un alignement avec notre câblage neuronal le plus profond, favorisant l'équilibre mental.",
        },
        {
          type: "section",
          title: "4. Le Qalb (Cœur) comme Centre de Perception",
        },
        {
          type: "paragraph",
          text: "En psychologie spirituelle, le Qalb (cœur) n'est pas qu'une pompe sanguine, c'est l'organe de la perception spirituelle. Les neurosciences de la cardiologie (neurocardiologie) révèlent que le cœur possède son propre réseau de dizaines de milliers de neurones (le 'cerveau du cœur') et envoie plus de signaux vers le cerveau que l'inverse, influençant directement notre état émotionnel et notre clarté mentale.",
        },
        {
          type: "takeaway",
          items: [
            "La prière et le Dhikr réguliers modifient physiquement la structure cérébrale, renforçant les zones de contrôle de l'attention.",
            "La connexion spirituelle active le nerf vague, plongeant le corps dans un état de Sakina (calme parasympathique).",
            "Le cœur et le cerveau communiquent de manière bidirectionnelle, le cœur influençant notre équilibre mental.",
          ],
        },
      ],
    },
    quiz: [
      {
        id: "q1",
        text: "Quelle discipline scientifique étudie les liens entre le cerveau, la neurologie et les expériences spirituelles ?",
        options: [
          "La génétique comportementale",
          "La neurothéologie",
          "L'humilité épistémique"
        ],
        correctIndex: 1,
        explanation: "La neurothéologie explore scientifiquement comment les pratiques spirituelles et religieuses affectent le fonctionnement et la structure du cerveau.",
      },
      {
        id: "q2",
        text: "Quel changement cérébral observe-t-on chez les personnes pratiquant la prière ou la méditation régulière ?",
        options: [
          "Une diminution de la mémoire.",
          "Une augmentation de la matière grise dans le cortex préfrontal.",
          "Une suractivité constante du lobe pariétal."
        ],
        correctIndex: 1,
        explanation: "Les pratiques contemplatives renforcent le cortex préfrontal, améliorant la concentration et la maîtrise de soi.",
      },
      {
        id: "q3",
        text: "Quel système nerveux est activé par le Dhikr et la Salat, diminuant le stress et activant la 'Sakina' ?",
        options: [
          "Le système nerveux parasympathique (via le nerf vague).",
          "Le système nerveux sympathique (stress).",
          "Le système sensoriel uniquement."
        ],
        correctIndex: 0,
        explanation: "L'activation du système parasympathique ralentit le rythme cardiaque et abaisse le cortisol, induisant la sérénité.",
      },
      {
        id: "q4",
        text: "Qu'est-ce que la 'Fitrah' selon la théologie islamique, en résonance avec les sciences cognitives ?",
        options: [
          "Un rituel d'aumône.",
          "La nature primordiale et l'inclination innée vers le Créateur.",
          "Un type de comportement impulsif."
        ],
        correctIndex: 1,
        explanation: "La Fitrah est l'état de pureté et la prédisposition naturelle à reconnaître le Divin, ce qui résonne avec notre câblage cognitif.",
      },
      {
        id: "q5",
        text: "Qu'a révélé la neurocardiologie moderne sur la relation entre le cœur et le cerveau ?",
        options: [
          "Le cœur obéit uniquement aux signaux du cerveau.",
          "Le cœur possède son propre système neuronal et envoie des signaux majeurs qui modulent le cerveau.",
          "Le cœur n'a aucun impact sur les émotions."
        ],
        correctIndex: 1,
        explanation: "Le cœur possède son propre réseau neuronal et transmet des informations importantes au cerveau, modulant ainsi nos émotions.",
      },
    ],
  },
  {
    id: "sabr",
    category: "islamic",
    order: 4,
    title: "La Patience, un Jardin Intérieur",
    subtitle: "La science de l'impulsion et la force spirituelle du Sabr.",
    durationMinutes: 5,
    keyReward: 5,
    content: {
      blocks: [
        {
          type: "section",
          title: "1. La Neurobiologie du Contrôle des Impulsions",
        },
        {
          type: "lead",
          text: "Le Sabr (la patience) est souvent confondu avec la résignation passive. Pourtant, c'est l'une des compétences de contrôle exécutif et d'alignement spirituel les plus puissantes de l'être humain.",
        },
        {
          type: "paragraph",
          text: "La patience est une lutte constante entre deux systèmes cérébraux. D'un côté, le système limbique (notre cerveau émotionnel et impulsif) qui réclame une gratification immédiate. De l'autre, le cortex préfrontal (siège de la raison et du contrôle de soi) qui évalue les bénéfices à long terme. Développer sa patience consiste à muscler les connexions neuronales du cortex préfrontal pour qu'il puisse moduler les impulsions du système limbique.",
        },
        {
          type: "section",
          title: "2. Le Test du Guimauve et l'Importance de la Confiance",
        },
        {
          type: "paragraph",
          text: "Le célèbre 'test du guimauve' de Stanford (Marshmallow Test) a prouvé que les enfants capables de différer leur gratification (attendre pour obtenir deux guimauves au lieu d'une seule immédiatement) réussissaient mieux dans leur vie future. Des études récentes montrent que cette capacité à attendre dépend de la confiance : si le cerveau fait confiance à son environnement (ou a une foi inébranlable dans la promesse divine), il accepte de patienter beaucoup plus facilement.",
        },
        {
          type: "section",
          title: "3. Le Sabr Jamil : Une Patience Active et Sublimée",
        },
        {
          type: "paragraph",
          text: "Le Coran parle de 'Sabr Jamil' (une belle patience). En psychologie islamique, c'est une patience active et digne : elle n'est pas accompagnée de plaintes destructrices ou de désespoir. C'est l'art de contenir sa réaction impulsive (Système 1) pour engager une action planifiée et vertueuse (Système 2), tout en plaçant sa confiance en Dieu (Tawakkul).",
        },
        {
          type: "section",
          title: "4. Le rôle de la Dopamine dans l'Attente",
        },
        {
          type: "paragraph",
          text: "La dopamine est le neurotransmetteur de la recherche et de la récompense. Lorsque nous succombons à l'impulsion, nous subissons un pic de dopamine éphémère suivi d'une chute. Cultiver la patience stabilise les niveaux de dopamine en orientant notre attention vers des buts lointains et nobles, protégeant notre cerveau de l'addiction aux micro-récompenses numériques et consumérises.",
        },
        {
          type: "takeaway",
          items: [
            "La patience est un muscle neurologique qui renforce le cortex préfrontal face à l'impulsivité limbique.",
            "La capacité à attendre (différer la gratification) est stimulée par la confiance et la foi.",
            "Le Sabr Jamil est une patience active, digne et constructive, ancrée dans le Tawakkul.",
          ],
        },
      ],
    },
    quiz: [
      {
        id: "q1",
        text: "Quel combat neurologique se joue lorsque nous devons faire preuve de patience ?",
        options: [
          "Entre le système lymphatique et les muscles.",
          "Entre le système limbique (impulsion) et le cortex préfrontal (régulation).",
          "Entre l'amygdale et le cervelet."
        ],
        correctIndex: 1,
        explanation: "La patience est le fruit d'une régulation du cortex préfrontal sur les désirs immédiats générés par le système limbique.",
      },
      {
        id: "q2",
        text: "Qu'a démontré le 'Test du Guimauve' (Marshmallow Test) de Stanford ?",
        options: [
          "Que manger du sucre améliore la mémoire.",
          "Que la capacité à différer la gratification est un fort prédicteur de réussite future.",
          "Que la patience n'a aucun impact sur l'apprentissage."
        ],
        correctIndex: 1,
        explanation: "Différer la gratification démontre un contrôle de soi robuste qui favorise la réussite à long terme.",
      },
      {
        id: "q3",
        text: "Quel facteur environnemental et psychologique favorise grandement la capacité à attendre ?",
        options: [
          "La fatigue physique.",
          "La confiance envers l'autorité et les promesses de l'environnement (ou la foi).",
          "L'impulsivité innée."
        ],
        correctIndex: 1,
        explanation: "Si le cerveau fait confiance à la promesse de récompense future (comme la promesse divine), il tolère beaucoup mieux l'attente.",
      },
      {
        id: "q4",
        text: "Qu'est-ce que le 'Sabr Jamil' (la belle patience) ?",
        options: [
          "Endurer passivement la souffrance en se plaignant à tout le monde.",
          "Une patience active, digne et confiante, sans complainte destructive.",
          "Abandonner ses objectifs face au premier obstacle."
        ],
        correctIndex: 1,
        explanation: "Le Sabr Jamil allie résilience émotionnelle, absence de ressentiment et poursuite d'actions nobles dans l'épreuve.",
      },
      {
        id: "q5",
        text: "Comment la patience influence-t-elle la dopamine dans le cerveau ?",
        options: [
          "Elle provoque des pics de dopamine incontrôlables.",
          "Elle stabilise la dopamine en entraînant le cerveau à anticiper des objectifs à long terme.",
          "Elle détruit les récepteurs de dopamine."
        ],
        correctIndex: 1,
        explanation: "La patience régule notre système de récompense et nous protège de la quête compulsive de gratification immédiate.",
      },
    ],
  },
  {
    id: "temps-gratitude",
    category: "psychology",
    order: 5,
    title: "Le Temps, la Gratitude et l'Attention",
    subtitle: "Reprendre le contrôle de sa ressource la plus précieuse : l'attention.",
    durationMinutes: 5,
    keyReward: 5,
    content: {
      blocks: [
        {
          type: "section",
          title: "1. L'Économie de l'Attention",
        },
        {
          type: "lead",
          text: "Dans notre monde hyperconnecté, le temps n'est plus la ressource la plus rare : c'est notre attention. L'attention est la devise de l'ère numérique.",
        },
        {
          type: "paragraph",
          text: "Le psychologue Mihaly Csikszentmihalyi, père du concept de 'Flow', explique que la qualité de notre vie dépend directement de la qualité de ce à quoi nous prêtons attention. Chaque fois que nous laissons une notification interrompre notre réflexion, nous fragmentons notre conscience. Scientifiquement, il faut en moyenne 23 minutes pour retrouver une concentration profonde après une interruption.",
        },
        {
          type: "section",
          title: "2. Le Mythe du Multitasking",
        },
        {
          type: "paragraph",
          text: "Les neurosciences ont définitivement prouvé que le multitâche (multitasking) humain est un mythe. Le cerveau ne fait pas deux choses à la fois : il fait du 'task-switching', c'est-à-step qu'il bascule rapidement d'une tâche à l'autre. Ce processus épuise le cortex préfrontal, augmente le cortisol (stress) et réduit notre QI effectif de 10 à 15 points temporairement.",
        },
        {
          type: "section",
          title: "3. La Gratitude comme Recâblage Neuronal",
        },
        {
          type: "paragraph",
          text: "Par défaut, notre cerveau a un biais de négativité (negativity bias) : il remarque les menaces et les manques 3 fois plus vite que les éléments positifs, car c'était utile pour la survie de nos ancêtres. Pour contrer ce biais, la pratique de la gratitude est essentielle.",
        },
        {
          type: "paragraph",
          text: "Des études menées par le chercheur Robert Emmons montrent que tenir un journal de gratitude pendant 21 jours modifie littéralement les voies neuronales, augmentant la production de dopamine et de sérotonine. La gratitude n'est pas qu'une politesse, c'est une reprogrammation neurobiologique.",
        },
        {
          type: "section",
          title: "4. Le temps en Islam (Al-Waqt)",
        },
        {
          type: "paragraph",
          text: "En spiritualité islamique, le temps est décrit comme une épée : si tu ne le coupes pas, il te coupe. Le prophète Muhammad (ﷺ) a enseigné que deux bienfaits sont souvent gaspillés par les gens : la santé et le temps libre. La notion de 'Barakah' (bénédiction) dans le temps signifie accomplir plus de choses bénéfiques dans une durée réduite, grâce à une attention pure et une intention (Niyyah) alignée.",
        },
        {
          type: "takeaway",
          items: [
            "Le multitâche est une illusion neurobiologique qui draine notre énergie.",
            "La gratitude répétée crée de nouvelles voies neuronales, produisant plus de sérotonine.",
            "L'attention est notre véritable monnaie ; la protéger est un acte spirituel.",
          ],
        },
      ],
    },
    quiz: [
      {
        id: "q1",
        text: "Combien de temps faut-il en moyenne pour retrouver une concentration profonde après une interruption ?",
        options: [
          "2 minutes",
          "23 minutes",
          "1 heure"
        ],
        correctIndex: 1,
        explanation: "Selon les études sur la concentration, il faut environ 23 minutes et 15 secondes pour se replonger pleinement dans une tâche complexe après une distraction.",
      },
      {
        id: "q2",
        text: "Que se passe-t-il neurologiquement lorsque nous essayons de faire du multitâche ?",
        options: [
          "Nous sommes 2 fois plus productifs.",
          "Notre cerveau active le mode 'Flow'.",
          "Notre cerveau bascule rapidement entre les tâches, ce qui épuise le cortex préfrontal."
        ],
        correctIndex: 2,
        explanation: "Le multitâche humain est en réalité du 'task-switching', un processus coûteux en énergie qui augmente le stress et réduit les capacités cognitives.",
      },
      {
        id: "q3",
        text: "Qu'est-ce que le 'biais de négativité' de notre cerveau ?",
        options: [
          "Une tendance à être triste en hiver.",
          "La capacité du cerveau à remarquer les éléments perçus comme des menaces beaucoup plus vite que le positif.",
          "Un refus psychologique d'apprendre de nouvelles choses."
        ],
        correctIndex: 1,
        explanation: "Le cerveau est conçu pour repérer le danger en priorité pour notre survie, ce qui nous pousse à nous focaliser sur ce qui ne va pas plutôt que sur ce qui va bien.",
      },
      {
        id: "q4",
        text: "Quel est l'effet de la pratique régulière de la gratitude sur le cerveau selon les neurosciences ?",
        options: [
          "Elle augmente le cortisol.",
          "Elle ne change rien biologiquement.",
          "Elle reprogramme les voies neuronales et augmente la dopamine et la sérotonine."
        ],
        correctIndex: 2,
        explanation: "La gratitude active les centres de récompense du cerveau, modifiant physiquement sa structure pour favoriser le bien-être (neuroplasticité).",
      },
      {
        id: "q5",
        text: "Que signifie la 'Barakah' dans le temps en spiritualité islamique ?",
        options: [
          "Avoir des journées de 30 heures.",
          "Une bénédiction qui permet d'accomplir des œuvres profondes et utiles dans un temps limité.",
          "Dormir moins de 4 heures par nuit."
        ],
        correctIndex: 1,
        explanation: "La Barakah est la dimension qualitative du temps : faire beaucoup de bien avec les mêmes 24 heures grâce à la pleine conscience et l'intention.",
      },
    ],
  },
];

export const getLessonById = (id: string): Lesson | undefined =>
  LESSONS.find((lesson) => lesson.id === id);

export const getLessonsByCategory = (category: LessonCategory) =>
  LESSONS.filter((lesson) => lesson.category === category);

export const getLessonsInOrder = () =>
  [...LESSONS].sort((a, b) => a.order - b.order);

// Le quiz doit être réussi à la perfection pour débloquer les clés et la leçon suivante.
export const QUIZ_REQUIRES_PERFECT_SCORE = true;
