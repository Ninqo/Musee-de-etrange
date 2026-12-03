import { describe, it, expect, vi, afterEach } from 'vitest';
import mongoose from 'mongoose';
import Card from '../_lib/models/Card.js';
import Player from '../_lib/models/Player.js';
import {
  CARDS_PER_BOOSTER,
  PITY_THRESHOLD,
  RARITIES,
  validatePseudo,
  rollRarity,
  evaluateCroupierCommentary,
  drawBoosterCards,
  calculateQuizReward,
} from '../_lib/boosterLogic.js';
import { INITIAL_CARDS, seedCardsIfEmpty } from '../_lib/seed.js';

const MOCK_CATALOG = [
  { _id: '1', code: 'C1', name: 'Carte Commune', rarity: RARITIES.COMMUNE },
  { _id: '2', code: 'R1', name: 'Carte Rare', rarity: RARITIES.RARE },
  { _id: '3', code: 'E1', name: 'Carte Épique', rarity: RARITIES.EPIQUE },
  { _id: '4', code: 'L1', name: 'Carte Légendaire', rarity: RARITIES.LEGENDAIRE },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe('validatePseudo', () => {
  it('accepte un pseudo alphanumérique valide et supprime les espaces externes', () => {
    expect(validatePseudo('  Ninqo_42  ')).toEqual({ valid: true, value: 'Ninqo_42' });
  });

  it('rejette les types non textuels et les caractères interdits', () => {
    expect(validatePseudo({ $ne: '' }).valid).toBe(false);
    expect(validatePseudo('a').valid).toBe(false);
    expect(validatePseudo('pseudo<script>').valid).toBe(false);
  });
});

describe('rollRarity et drawBoosterCards', () => {
  it('retourne une rareté valide et force légendaire au seuil de pity', () => {
    const validRarities = Object.values(RARITIES);
    expect(validRarities).toContain(rollRarity(0));
    expect(rollRarity(PITY_THRESHOLD)).toBe(RARITIES.LEGENDAIRE);
  });

  it('tire exactement 3 cartes et réinitialise le pity sur une carte légendaire', () => {
    const result = drawBoosterCards(MOCK_CATALOG, PITY_THRESHOLD);
    expect(result.cards).toHaveLength(CARDS_PER_BOOSTER);
    expect(result.cards[0].rarity).toBe(RARITIES.LEGENDAIRE);
    expect(result.nextPity).toBeLessThan(PITY_THRESHOLD);
  });

  it('gère un catalogue ne contenant qu’une seule carte', () => {
    const singleCardCatalog = [MOCK_CATALOG[0]];
    const result = drawBoosterCards(singleCardCatalog, 0);
    expect(result.cards).toHaveLength(CARDS_PER_BOOSTER);
    expect(result.nextPity).toBe(CARDS_PER_BOOSTER);
    expect(result.croupier.mood).toBe('standard');
  });

  it('lève une erreur si le catalogue est vide', () => {
    expect(() => drawBoosterCards([], 0)).toThrow();
  });
});

describe('evaluateCroupierCommentary et calculateQuizReward', () => {
  it('adapte l’humeur du Croupier IA selon la rareté et la proximité du pity', () => {
    expect(evaluateCroupierCommentary([{ rarity: RARITIES.LEGENDAIRE }], 0).mood).toBe('jackpot');
    expect(evaluateCroupierCommentary([{ rarity: RARITIES.EPIQUE }], 0).mood).toBe('generous');
    expect(
      evaluateCroupierCommentary([{ rarity: RARITIES.COMMUNE }], PITY_THRESHOLD - 1).mood
    ).toBe('teasing');
  });

  it('calcule correctement le score et les crédits du quiz', () => {
    expect(calculateQuizReward([1, 2, 0], [1, 3, 0])).toEqual({
      score: 2,
      total: 3,
      reward: 100,
    });
    expect(calculateQuizReward(null, [])).toEqual({ score: 0, total: 0, reward: 0 });
  });
});

describe('seedCardsIfEmpty et modèles Mongoose', () => {
  it('insère les cartes initiales uniquement lorsque la base est vide', async () => {
    const countSpy = vi.spyOn(Card, 'countDocuments').mockResolvedValueOnce(0);
    const insertSpy = vi.spyOn(Card, 'insertMany').mockResolvedValueOnce(INITIAL_CARDS);

    const firstRun = await seedCardsIfEmpty();
    expect(firstRun).toEqual({ seeded: true, count: INITIAL_CARDS.length });
    expect(insertSpy).toHaveBeenCalledTimes(1);

    countSpy.mockResolvedValueOnce(12);
    const secondRun = await seedCardsIfEmpty();
    expect(secondRun).toEqual({ seeded: false, count: 12 });
  });

  it('valide la structure de Player avec le champ ownedCards', () => {
    const fakeCardId = new mongoose.Types.ObjectId();
    const player = new Player({
      pseudo: 'Conservateur',
      ownedCards: [{ cardId: fakeCardId, count: 2 }],
    });

    expect(player.validateSync()).toBeUndefined();
    expect(player.ownedCards).toHaveLength(1);
    expect(player.ownedCards[0].count).toBe(2);
  });
});