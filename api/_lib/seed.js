import Card from './models/Card.js';

export const INITIAL_CARDS = [
  {
    "code": "MUSEE-001",
    "name": "2007 Présentation du premier iPhone",
    "rarity": "legendaire",
    "power": 95,
    "description": "Début de la révolution du smartphone moderne, plaçant l'accès permanent à Internet dans la poche de milliards d'utilisateurs."
  },
  {
    "code": "MUSEE-002",
    "name": "2008 Création et lancement du Bitcoin",
    "rarity": "epique",
    "power": 85,
    "description": "Apparition de la première monnaie numérique décentralisée basée sur la technologie blockchain, bouleversant la finance traditionnelle."
  },
  {
    "code": "MUSEE-003",
    "name": "2012 Découverte du boson de Higgs",
    "rarity": "rare",
    "power": 75,
    "description": "Le calcul informatique massif devient un outil indispensable aux grandes découvertes de la physique fondamentale."
  },
  {
    "code": "MUSEE-004",
    "name": "2020 Explosion des visioconférences",
    "rarity": "commune",
    "power": 60,
    "description": "Démocratisation mondiale des outils de communication vidéo : le travail et l'école à distance changent radicalement d'échelle."
  },
  {
    "code": "MUSEE-005",
    "name": "2022 Lancement de ChatGPT",
    "rarity": "legendaire",
    "power": 96,
    "description": "Déployé le 30 novembre 2022 par OpenAI, cet agent conversationnel marque l'entrée de l'intelligence artificielle générative dans le grand public."
  },
  {
    "code": "MUSEE-006",
    "name": "2023 Lancement de Google Bard (Gemini)",
    "rarity": "commune",
    "power": 68,
    "description": "Riposte de Google face à OpenAI, déclenchant une accélération sans précédent de la compétition entre les géants de la tech."
  },
  {
    "code": "MUSEE-007",
    "name": "2024 AlphaFold 3",
    "rarity": "epique",
    "power": 88,
    "description": "Dans la lignée des percées scientifiques de 2012, l'IA prédit avec précision les interactions entre les molécules biologiques."
  },
  {
    "code": "MUSEE-008",
    "name": "2030 Atteinte de la Singularité",
    "rarity": "legendaire",
    "power": 99,
    "description": "Point de bascule technologique : l'intelligence artificielle s'améliore désormais bien plus vite que l'humain ne pourrait l'y aider."
  },
  {
    "code": "MUSEE-009",
    "name": "2035 Modèle d'IA Quantique",
    "rarity": "epique",
    "power": 92,
    "description": "Fusion des deux révolutions majeures : naissance d'une nouvelle génération d'intelligence artificielle propulsée par le calcul quantique."
  },
  {
    "code": "MUSEE-010",
    "name": "2036 Premier ordinateur quantique public",
    "rarity": "rare",
    "power": 82,
    "description": "Ouverture du calcul quantique au grand public, marquant le début d'une nouvelle ère informatique accessible à tous."
  },
  {
    "code": "MUSEE-011",
    "name": "2038 Révolution de la cybersécurité",
    "rarity": "rare",
    "power": 72,
    "description": "Apparition de nouveaux métiers face à l'obsolescence des anciens chiffrements : la cryptographie et la sécurité numérique sont entièrement repensées."
  },
  {
    "code": "MUSEE-012",
    "name": "2041 Réacteur à fusion nucléaire rentable",
    "rarity": "legendaire",
    "power": 98,
    "description": "Grâce aux simulations quantiques, l'humanité maîtrise enfin la fusion nucléaire et produit plus d'énergie qu'elle n'en dépense."
  },
  {
    "code": "MUSEE-013",
    "name": "2043 Remède contre le cancer",
    "rarity": "legendaire",
    "power": 100,
    "description": "L'accélération quantique de l'étude des protéines aboutit à la synthèse d'une protéine thérapeutique permettant de guérir le cancer."
  }
];

export async function seedCardsIfEmpty() {
  const existingCount = await Card.countDocuments();
  if (existingCount > 0) {
    return { seeded: false, count: existingCount };
  }
  await Card.insertMany(INITIAL_CARDS);
  return { seeded: true, count: INITIAL_CARDS.length };
}