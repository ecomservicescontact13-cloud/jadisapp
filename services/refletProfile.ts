import {
  RefletDomain,
  RefletAnswer,
  RefletProfile,
  HabitInput,
  IntentionInput,
} from "../types/reflet";
import { DOMAINS, ARCHETYPES } from "../data/refletArchetypes";
import { REFLET_QUESTIONS, DAILY_QUIZ_QUESTIONS } from "../data/refletQuestions";

export function habitDomainBoost(
  habit: HabitInput
): Partial<Record<RefletDomain, number>> {
  const name = habit.name.toLowerCase();
  const boost: Partial<Record<RefletDomain, number>> = {};

  const completedRatio = Math.min(habit.completedToday / habit.targetPerDay, 1);
  const streakBonus = Math.min(habit.streak * 0.08, 0.8);
  const completionBonus = completedRatio * 0.6;
  const totalBonus = Math.min(completionBonus + streakBonus, 1.2);

  const assign = (domain: RefletDomain, weight = 1) => {
    boost[domain] = (boost[domain] || 0) + totalBonus * weight;
  };

  if (name.match(/fajr|prière|priere|salawat|dhuhr|asr|maghrib|isha/)) assign("priere");
  if (name.match(/dhikr|coran|quran|lecture|adkar|tasbih|istighfar/)) assign("dhikr");
  if (name.match(/colère|colere|parole|patience|humilité|humilite|vérité|verite|caractère|caractere|ego/))
    assign("caractere");
  if (name.match(/famille|ami|proche|parent|relation|sourire|appel|message|pardon/))
    assign("relations");
  if (name.match(/eau|sport|marche|sommeil|manger|nourriture|corps|santé|sante|jeûne|jeune/))
    assign("sante");

  // Fallback par catégorie
  if (Object.keys(boost).length === 0) {
    switch (habit.category) {
      case "spiritual":
        assign("priere", 0.6);
        assign("dhikr", 0.6);
        assign("intention", 0.3);
        break;
      case "physical":
        assign("sante");
        break;
      case "social":
        assign("relations");
        break;
      case "mental":
        assign("intention", 0.7);
        assign("caractere", 0.4);
        break;
      default:
        assign("intention");
    }
  }

  return boost;
}

export function intentionDomainBoost(
  intention?: IntentionInput | null
): Partial<Record<RefletDomain, number>> {
  if (!intention?.category) return {};
  const boost: Partial<Record<RefletDomain, number>> = {};
  const value = 0.4;

  switch (intention.category) {
    case "character":
      boost.caractere = value;
      break;
    case "worship":
      boost.priere = value * 0.6;
      boost.dhikr = value * 0.5;
      boost.intention = value * 0.6;
      break;
    case "relationships":
      boost.relations = value;
      break;
    case "self":
      boost.sante = value * 0.6;
      boost.intention = value * 0.6;
      break;
  }

  return boost;
}

export function dailyAnswersDomainBoost(
  dailyAnswers: RefletAnswer[]
): Partial<Record<RefletDomain, number>> {
  const boost: Partial<Record<RefletDomain, number>> = {};
  dailyAnswers.forEach((answer) => {
    const question = DAILY_QUIZ_QUESTIONS.find((q) => q.id === answer.questionId);
    if (!question) return;
    const option = question.options[answer.optionIndex];
    if (!option) return;
    Object.entries(option.scores).forEach(([domain, value]) => {
      if (domain in boost) {
        boost[domain as RefletDomain] =
          (boost[domain as RefletDomain] || 0) + (value || 0) * 0.5;
      } else {
        boost[domain as RefletDomain] = (value || 0) * 0.5;
      }
    });
  });
  return boost;
}

export function finalizeProfile(scores: Record<RefletDomain, number>): RefletProfile {
  const sorted = DOMAINS.slice().sort((a, b) => scores[a] - scores[b]);
  const dominant = sorted[sorted.length - 1];
  const weaknesses = sorted.slice(0, 2);

  const advice = Array.from(
    new Set(weaknesses.flatMap((domain) => ARCHETYPES[domain].advice))
  );

  return {
    scores,
    dominant,
    weaknesses,
    archetype: ARCHETYPES[dominant].name,
    advice,
  };
}

export function computeProfile(answers: RefletAnswer[]): RefletProfile {
  const scores = DOMAINS.reduce((acc, domain) => {
    acc[domain] = 0;
    return acc;
  }, {} as Record<RefletDomain, number>);

  answers.forEach((answer) => {
    const question = REFLET_QUESTIONS.find((q) => q.id === answer.questionId);
    if (!question) return;
    const option = question.options[answer.optionIndex];
    if (!option) return;
    Object.entries(option.scores).forEach(([domain, value]) => {
      if (domain in scores) {
        scores[domain as RefletDomain] += value;
      }
    });
  });

  return finalizeProfile(scores);
}

export function computeRecalibratedProfile(
  answers: RefletAnswer[],
  habits: HabitInput[],
  intention?: IntentionInput | null,
  dailyAnswers: RefletAnswer[] = [],
  completedPrayersCount = 0,
  completedLessons: { id: string; category: string }[] = []
): RefletProfile {
  const base = computeProfile(answers);

  const updatedScores = { ...base.scores };

  habits.forEach((habit) => {
    const boosts = habitDomainBoost(habit);
    Object.entries(boosts).forEach(([domain, value]) => {
      if (domain in updatedScores) {
        updatedScores[domain as RefletDomain] += value;
      }
    });
  });

  const intentionBoosts = intentionDomainBoost(intention);
  Object.entries(intentionBoosts).forEach(([domain, value]) => {
    if (domain in updatedScores) {
      updatedScores[domain as RefletDomain] += value;
    }
  });

  const dailyBoosts = dailyAnswersDomainBoost(dailyAnswers);
  Object.entries(dailyBoosts).forEach(([domain, value]) => {
    if (domain in updatedScores) {
      updatedScores[domain as RefletDomain] += value;
    }
  });

  // 4. Completed prayers boost (each completed prayer adds +0.8 to 'priere', max +4.0)
  if (completedPrayersCount > 0) {
    updatedScores.priere = (updatedScores.priere || 0) + completedPrayersCount * 0.8;
  }

  // 5. Miftah lessons progress boost (islamic -> +0.5 priere & +0.5 dhikr, psychology -> +0.8 caractere)
  completedLessons.forEach((lesson) => {
    if (lesson.category === "islamic") {
      updatedScores.priere = (updatedScores.priere || 0) + 0.5;
      updatedScores.dhikr = (updatedScores.dhikr || 0) + 0.5;
    } else if (lesson.category === "psychology") {
      updatedScores.caractere = (updatedScores.caractere || 0) + 0.8;
    }
  });

  // Plafonner à 9 et garder un minimum de 0
  DOMAINS.forEach((domain) => {
    updatedScores[domain] = Math.max(
      0,
      Math.min(9, Math.round(updatedScores[domain] * 10) / 10)
    );
  });

  return finalizeProfile(updatedScores);
}

export function getDailyScore(profile: RefletProfile | null): number {
  if (!profile) return 0;
  const avg = Object.values(profile.scores).reduce((a, b) => a + b, 0) / DOMAINS.length;
  return Math.round((avg / 9) * 100);
}

export function getTodayFocus(profile: RefletProfile | null): RefletDomain | null {
  if (!profile) return null;
  return profile.weaknesses[0] ?? null;
}

export function getTodayAdvice(profile: RefletProfile | null): string | null {
  const focus = getTodayFocus(profile);
  if (!focus) return null;
  return ARCHETYPES[focus].advice[0] ?? null;
}
