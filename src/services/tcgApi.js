export const BOOSTER_PRICE = 100;
export const PITY_MAX = 5;

const RARITY_CONFIG = Object.freeze({
  commune: { label: 'Commune', badge: 'C' },
  rare: { label: 'Rare', badge: 'R' },
  epique: { label: 'Épique', badge: 'E' },
  legendaire: { label: 'Légendaire', badge: 'L' },
});

export const DEMO_CATALOG = [
  {
    _id: 'demo-001',
    code: 'MUSEE-001',
    name: 'Horloge à Treize Heures',
    category: 'Artefact',
    rarity: 'commune',
    power: 15,
    description: 'Ses aiguilles reculent uniquement lorsqu’un visiteur doute de l’heure.',
    discoveredBy: 'Salle des Pendules',
  },
  {
    _id: 'demo-005',
    code: 'MUSEE-005',
    name: 'Miroir sans Reflet',
    category: 'Relique',
    rarity: 'rare',
    power: 42,
    description: 'Affiche la pièce telle qu’elle était exactement cent ans plus tôt.',
    discoveredBy: 'Galerie des Glaces',
  },
  {
    _id: 'demo-008',
    code: 'MUSEE-008',
    name: 'Pingu Sentinelle Linux',
    category: 'Créature',
    rarity: 'epique',
    power: 72,
    description: 'Guide les visiteurs perdus à travers les couloirs du système ouvert.',
    discoveredBy: 'Pavillon Libre',
  },
  {
    _id: 'demo-011',
    code: 'MUSEE-011',
    name: 'Œil d’Obsidienne du Croupier',
    category: 'Anomalie',
    rarity: 'legendaire',
    power: 95,
    description: 'Perçoit chaque probabilité avant même que la carte ne soit tirée.',
    discoveredBy: 'Chambre Haute',
  },
];

function getSecureIndex(length) {
  const buffer = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buffer);
  return buffer[0] % length;
}

export function createDemoSession() {
  return {
    player: {
      pseudo: 'Conservateur_Demo',
      credits: 300,
      boostersAvailable: 2,
      pityCounter: 3,
      ownedCards: [{ cardId: DEMO_CATALOG[0], count: 1 }],
    },
    cards: DEMO_CATALOG,
  };
}

export function drawDemoBooster(currentOwnedCards = []) {
  const randomCommonOrRare = DEMO_CATALOG[getSecureIndex(2)];
  const epicCard = DEMO_CATALOG[2];
  const legendaryCard = DEMO_CATALOG[3];
  const drawnCards = [randomCommonOrRare, epicCard, legendaryCard];

  const nextOwned = currentOwnedCards.map((entry) => ({ ...entry }));
  for (const drawn of drawnCards) {
    const existing = nextOwned.find(
      (entry) => String(entry.cardId?._id ?? entry.cardId) === String(drawn._id)
    );
    if (existing) {
      existing.count += 1;
    } else {
      nextOwned.push({ cardId: drawn, count: 1 });
    }
  }

  return {
    drawnCards,
    croupier: {
      mood: 'jackpot',
      message:
        'Mode Démo — Le Croupier IA révèle une Épique et une Légendaire pour tester les effets !',
    },
    pityCounter: 0,
    ownedCards: nextOwned,
  };
}

export function getRarityMeta(rarity) {
  return RARITY_CONFIG[rarity] || RARITY_CONFIG.commune;
}

export function computePityProgress(pityCounter) {
  const safeValue = Math.max(0, Number(pityCounter) || 0);
  return Math.min(100, Math.round((safeValue / PITY_MAX) * 100));
}

export function buildOwnedMap(ownedCards) {
  const map = new Map();
  if (!Array.isArray(ownedCards)) {
    return map;
  }
  for (const entry of ownedCards) {
    const rawId = entry?.cardId?._id ?? entry?.cardId;
    if (rawId) {
      map.set(String(rawId), Number(entry.count) || 1);
    }
  }
  return map;
}

async function requestJson(url, options = {}) {
  const response = await globalThis.fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || 'Erreur de communication avec le serveur du musée.');
  }
  return payload;
}

export function loginOrCreatePlayer(pseudo) {
  return requestJson('/api/players', {
    method: 'POST',
    body: JSON.stringify({ pseudo }),
  });
}

export function fetchCatalog() {
  return requestJson('/api/cards');
}

export function buyBooster(pseudo) {
  return requestJson('/api/boosters/buy', {
    method: 'POST',
    body: JSON.stringify({ pseudo }),
  });
}

export function openBooster(pseudo) {
  return requestJson('/api/boosters/open', {
    method: 'POST',
    body: JSON.stringify({ pseudo }),
  });
}