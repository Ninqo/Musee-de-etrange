import { randomInt } from 'node:crypto';

export const BOOSTER_COST = 100;
export const CARDS_PER_BOOSTER = 3;
export const PITY_THRESHOLD = 5;

export const RARITIES = Object.freeze({
  COMMUNE: 'commune',
  RARE: 'rare',
  EPIQUE: 'epique',
  LEGENDAIRE: 'legendaire',
});

const PSEUDO_REGEX = /^[a-zA-Z0-9_-]{2,24}$/;

export function validatePseudo(rawPseudo) {
  if (typeof rawPseudo !== 'string') {
    return { valid: false, error: 'Le pseudo doit être une chaîne de caractères.' };
  }
  const trimmed = rawPseudo.trim();
  if (!PSEUDO_REGEX.test(trimmed)) {
    return {
      valid: false,
      error: 'Le pseudo doit contenir entre 2 et 24 caractères (lettres, chiffres, _ ou -).',
    };
  }
  return { valid: true, value: trimmed };
}

function pickSecureElement(items) {
  if (items.length === 1) {
    return items[0];
  }
  const index = randomInt(0, items.length);
  return items[index];
}

export function rollRarity(pityCounter = 0) {
  if (pityCounter >= PITY_THRESHOLD) {
    return RARITIES.LEGENDAIRE;
  }
  const roll = randomInt(0, 100);
  if (roll < 5) {
    return RARITIES.LEGENDAIRE;
  }
  if (roll < 20) {
    return RARITIES.EPIQUE;
  }
  if (roll < 50) {
    return RARITIES.RARE;
  }
  return RARITIES.COMMUNE;
}

export function evaluateCroupierCommentary(drawnCards, nextPity) {
  const hasLegendary = drawnCards.some((card) => card.rarity === RARITIES.LEGENDAIRE);
  if (hasLegendary) {
    return {
      mood: 'jackpot',
      message:
        'Le Croupier IA ajuste son monocle : une relique légendaire émerge des archives interdites !',
    };
  }

  const hasEpic = drawnCards.some((card) => card.rarity === RARITIES.EPIQUE);
  if (hasEpic) {
    return {
      mood: 'generous',
      message:
        'Le Croupier IA hoche la tête : belle prise épique, les capteurs du musée s’affolent.',
    };
  }

  if (nextPity >= PITY_THRESHOLD - 1) {
    return {
      mood: 'teasing',
      message:
        'Le Croupier IA murmure : la prochaine ouverture déclenchera la garantie légendaire...',
    };
  }

  return {
    mood: 'standard',
    message:
      'Le Croupier IA classe vos spécimens : continuez vos fouilles pour débloquer les pièces rares.',
  };
}

export function drawBoosterCards(catalog, currentPity = 0) {
  if (!Array.isArray(catalog) || catalog.length === 0) {
    throw new Error('Le catalogue de cartes est vide ou invalide.');
  }

  const cards = [];
  let pity = Math.max(0, Number(currentPity) || 0);

  for (let i = 0; i < CARDS_PER_BOOSTER; i += 1) {
    const targetRarity = rollRarity(pity);
    const matchingPool = catalog.filter((card) => card.rarity === targetRarity);
    const pool = matchingPool.length > 0 ? matchingPool : catalog;
    const selected = pickSecureElement(pool);
    cards.push(selected);

    if (selected.rarity === RARITIES.LEGENDAIRE || selected.rarity === RARITIES.EPIQUE) {
      pity = 0;
    } else {
      pity += 1;
    }
  }

  const croupier = evaluateCroupierCommentary(cards, pity);
  return { cards, nextPity: pity, croupier };
}

export function calculateQuizReward(answers, expectedAnswers) {
  if (!Array.isArray(answers) || !Array.isArray(expectedAnswers) || expectedAnswers.length === 0) {
    return { score: 0, total: 0, reward: 0 };
  }

  let score = 0;
  for (let i = 0; i < expectedAnswers.length; i += 1) {
    if (answers[i] === expectedAnswers[i]) {
      score += 1;
    }
  }

  const reward = score * 50;
  return { score, total: expectedAnswers.length, reward };
}