import Card from './models/Card.js';

export const INITIAL_CARDS = [
  {
    code: 'MUSEE-001',
    name: 'Horloge à Treize Heures',
    category: 'Artefact',
    rarity: 'commune',
    power: 15,
    description: 'Ses aiguilles reculent uniquement lorsqu’un visiteur doute de l’heure.',
    discoveredBy: 'Salle des Pendules',
  },
  {
    code: 'MUSEE-002',
    name: 'Boussole du Nord Magnétique Inversé',
    category: 'Artefact',
    rarity: 'commune',
    power: 18,
    description: 'Indique toujours la sortie la plus éloignée du bâtiment.',
    discoveredBy: 'Expédition Arctique 1924',
  },
  {
    code: 'MUSEE-003',
    name: 'Lanterne à Lumière Froide',
    category: 'Relique',
    rarity: 'commune',
    power: 20,
    description: 'Éclaire les inscriptions invisibles sans projeter la moindre ombre.',
    discoveredBy: 'Crypte Sud',
  },
  {
    code: 'MUSEE-004',
    name: 'Fiole de Brouillard Captif',
    category: 'Anomalie',
    rarity: 'commune',
    power: 22,
    description: 'Un nuage miniature tourne en rond contre le bouchon de liège.',
    discoveredBy: 'Laboratoire Brumeux',
  },
  {
    code: 'MUSEE-005',
    name: 'Miroir sans Reflet',
    category: 'Relique',
    rarity: 'rare',
    power: 42,
    description: 'Affiche la pièce telle qu’elle était exactement cent ans plus tôt.',
    discoveredBy: 'Galerie des Glaces',
  },
  {
    code: 'MUSEE-006',
    name: 'Automate Scribe d’Alan',
    category: 'Créature',
    rarity: 'rare',
    power: 48,
    description: 'Rédige des rubans perforés dès qu’une énigme reste sans réponse.',
    discoveredBy: 'Atelier Mécanique',
  },
  {
    code: 'MUSEE-007',
    name: 'Sablier de Verre Noir',
    category: 'Artefact',
    rarity: 'rare',
    power: 45,
    description: 'Le sable remonte vers le haut tant que personne ne le regarde.',
    discoveredBy: 'Réserve Scellée',
  },
  {
    code: 'MUSEE-008',
    name: 'Pingu Sentinelle Linux',
    category: 'Créature',
    rarity: 'epique',
    power: 72,
    description: 'Guide les visiteurs perdus à travers les couloirs du système ouvert.',
    discoveredBy: 'Pavillon Libre',
  },
  {
    code: 'MUSEE-009',
    name: 'Grimoire du Code Oublié',
    category: 'Relique',
    rarity: 'epique',
    power: 78,
    description: 'Ses pages se recompilent toutes seules à minuit pile.',
    discoveredBy: 'Archives Centrales',
  },
  {
    code: 'MUSEE-010',
    name: 'Clé du Coffre Quantique',
    category: 'Anomalie',
    rarity: 'epique',
    power: 80,
    description: 'Ouvre simultanément deux serrures situées à des étages différents.',
    discoveredBy: 'Salle Cyber-Escape',
  },
  {
    code: 'MUSEE-011',
    name: 'Œil d’Obsidienne du Croupier',
    category: 'Anomalie',
    rarity: 'legendaire',
    power: 95,
    description: 'Perçoit chaque probabilité avant même que la carte ne soit tirée.',
    discoveredBy: 'Chambre Haute',
  },
  {
    code: 'MUSEE-012',
    name: 'Cœur Mécanique du Musée',
    category: 'Relique',
    rarity: 'legendaire',
    power: 99,
    description: 'Maintient toutes les curiosités du bâtiment en équilibre hors du temps.',
    discoveredBy: 'Fondations du Musée',
  },
];

export async function seedCardsIfEmpty() {
  const existingCount = await Card.countDocuments();
  if (existingCount > 0) {
    return { seeded: false, count: existingCount };
  }
  await Card.insertMany(INITIAL_CARDS);
  return { seeded: true, count: INITIAL_CARDS.length };
}