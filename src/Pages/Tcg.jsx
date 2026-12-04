import { useEffect, useMemo, useState } from "react";
import TcgCard from "../components/TcgCard.jsx";
import "../styles/Tcg.css";

const CARDS_DATA = [
  {
    code: "MUSEE-001",
    name: "2007 Présentation du premier iPhone",
    rarity: "legendaire",
    power: 95,
    description:
      "Début de la révolution du smartphone moderne, plaçant l'accès permanent à Internet dans la poche de milliards d'utilisateurs.",
  },
  {
    code: "MUSEE-002",
    name: "2008 Création et lancement du Bitcoin",
    rarity: "epique",
    power: 85,
    description:
      "Apparition de la première monnaie numérique décentralisée basée sur la technologie blockchain, bouleversant la finance traditionnelle.",
  },
  {
    code: "MUSEE-003",
    name: "2012 Découverte du boson de Higgs",
    rarity: "rare",
    power: 75,
    description:
      "Le calcul informatique massif devient un outil indispensable aux grandes découvertes de la physique fondamentale.",
  },
  {
    code: "MUSEE-004",
    name: "2020 Explosion des visioconférences",
    rarity: "commune",
    power: 60,
    description:
      "Démocratisation mondiale des outils de communication vidéo : le travail et l'école à distance changent radicalement d'échelle.",
  },
  {
    code: "MUSEE-005",
    name: "2022 Lancement de ChatGPT",
    rarity: "legendaire",
    power: 96,
    description:
      "Déployé le 30 novembre 2022 par OpenAI, cet agent conversationnel marque l'entrée de l'intelligence artificielle générative dans le grand public.",
  },
  {
    code: "MUSEE-006",
    name: "2023 Lancement de Google Bard (Gemini)",
    rarity: "commune",
    power: 68,
    description:
      "Riposte de Google face à OpenAI, déclenchant une accélération sans précédent de la compétition entre les géants de la tech.",
  },
  {
    code: "MUSEE-007",
    name: "2024 AlphaFold 3",
    rarity: "epique",
    power: 88,
    description:
      "Dans la lignée des percées scientifiques de 2012, l'IA prédit avec précision les interactions entre les molécules biologiques.",
  },
  {
    code: "MUSEE-008",
    name: "2030 Atteinte de la Singularité",
    rarity: "legendaire",
    power: 99,
    description:
      "Point de bascule technologique : l'intelligence artificielle s'améliore désormais bien plus vite que l'humain ne pourrait l'y aider.",
  },
  {
    code: "MUSEE-009",
    name: "2035 Modèle d'IA Quantique",
    rarity: "epique",
    power: 92,
    description:
      "Fusion des deux révolutions majeures : naissance d'une nouvelle génération d'intelligence artificielle propulsée par le calcul quantique.",
  },
  {
    code: "MUSEE-010",
    name: "2036 Premier ordinateur quantique public",
    rarity: "rare",
    power: 82,
    description:
      "Ouverture du calcul quantique au grand public, marquant le début d'une nouvelle ère informatique accessible à tous.",
  },
  {
    code: "MUSEE-011",
    name: "2038 Révolution de la cybersécurité",
    rarity: "rare",
    power: 72,
    description:
      "Apparition de nouveaux métiers face à l'obsolescence des anciens chiffrements : la cryptographie et la sécurité numérique sont entièrement repensées.",
  },
  {
    code: "MUSEE-012",
    name: "2041 Réacteur à fusion nucléaire rentable",
    rarity: "legendaire",
    power: 98,
    description:
      "Grâce aux simulations quantiques, l'humanité maîtrise enfin la fusion nucléaire et produit plus d'énergie qu'elle n'en dépense.",
  },
  {
    code: "MUSEE-013",
    name: "2043 Remède contre le cancer",
    rarity: "legendaire",
    power: 100,
    description:
      "L'accélération quantique de l'étude des protéines aboutit à la synthèse d'une protéine thérapeutique permettant de guérir le cancer.",
  },
];

const RARITY_WEIGHTS = {
  commune: 45,
  rare: 30,
  epique: 17,
  legendaire: 8,
};

function drawBooster(cards, count = 3) {
  const weighted = cards.map((card) => ({
    card,
    weight: RARITY_WEIGHTS[(card.rarity || "commune").toLowerCase()] || 20,
  }));
  const result = [];
  for (let i = 0; i < count; i += 1) {
    const total = weighted.reduce((acc, item) => acc + item.weight, 0);
    let pick = Math.random() * total;
    for (const item of weighted) {
      pick -= item.weight;
      if (pick <= 0) {
        result.push(item.card);
        break;
      }
    }
  }
  return result;
}

export default function Tcg() {
  const [cards, setCards] = useState(CARDS_DATA);
  const [unlocked, setUnlocked] = useState(() => {
    try {
      const stored = localStorage.getItem("tcg_unlocked_cards");
      return stored ? JSON.parse(stored) : ["MUSEE-001"];
    } catch {
      return ["MUSEE-001"];
    }
  });
  const [boosterCards, setBoosterCards] = useState([]);
  const [eraFilter, setEraFilter] = useState("all");
  const [rarityFilter, setRarityFilter] = useState("all");
  const [showAll, setShowAll] = useState(true);
  const [inspectedCard, setInspectedCard] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/cards")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setCards(data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("tcg_unlocked_cards", JSON.stringify(unlocked));
    } catch {}
  }, [unlocked]);

  const handleOpenBooster = () => {
    const drawn = drawBooster(cards, 3);
    setBoosterCards(drawn);
    setUnlocked((prev) => [...new Set([...prev, ...drawn.map((c) => c.code)])]);
  };

  const visibleCards = useMemo(() => {
    return cards.filter((card) => {
      const num = parseInt((card.code || "").replace(/\D/g, ""), 10) || 0;
      if (eraFilter === "genesis" && num > 4) return false;
      if (eraFilter === "ai" && (num < 5 || num > 8)) return false;
      if (eraFilter === "quantum" && num < 9) return false;
      if (
        rarityFilter !== "all" &&
        (card.rarity || "").toLowerCase() !== rarityFilter
      ) {
        return false;
      }
      return true;
    });
  }, [cards, eraFilter, rarityFilter]);

  return (
    <div className="tcg-container">
      <section className="tcg-banner">
        <span className="tcg-eyebrow">Collection Musée · 2007 – 2043</span>
        <h1>Le TCG des Révolutions Technologiques</h1>
        <p>
          Explorez les 13 cartes de la collection, ouvrez des boosters pour
          compléter votre album et comparez la puissance (PWR) et la rareté de
          chaque jalon historique ou prospectif.
        </p>

        <div className="tcg-banner-actions">
          <button
            type="button"
            className="tcg-open-booster-btn"
            onClick={handleOpenBooster}
          >
            Ouvrir un Booster (3 cartes)
          </button>

          <div className="tcg-counter">
            <span>Débloquées :</span>
            <strong>
              {unlocked.length} / {cards.length}
            </strong>
          </div>
        </div>
      </section>

      {boosterCards.length > 0 && (
        <section className="tcg-booster-box" aria-live="polite">
          <div className="tcg-booster-header">
            <h2>Tirage du Booster</h2>
            <button
              type="button"
              className="tcg-secondary-btn"
              onClick={() => setBoosterCards([])}
            >
              Masquer
            </button>
          </div>
          <div className="tcg-grid tcg-booster-grid">
            {boosterCards.map((card, idx) => (
              <TcgCard
                key={`${card.code}-pull-${idx}`}
                card={card}
                onSelect={setInspectedCard}
              />
            ))}
          </div>
        </section>
      )}

      <section className="tcg-album">
        <div className="tcg-filters">
          <div className="tcg-era-tabs" role="group" aria-label="Filtrer par époque">
            <button
              type="button"
              className={eraFilter === "all" ? "is-active" : ""}
              onClick={() => setEraFilter("all")}
            >
              Toutes ({cards.length})
            </button>
            <button
              type="button"
              className={eraFilter === "genesis" ? "is-active" : ""}
              onClick={() => setEraFilter("genesis")}
            >
              Genèse (2007–2020)
            </button>
            <button
              type="button"
              className={eraFilter === "ai" ? "is-active" : ""}
              onClick={() => setEraFilter("ai")}
            >
              Ère IA (2022–2030)
            </button>
            <button
              type="button"
              className={eraFilter === "quantum" ? "is-active" : ""}
              onClick={() => setEraFilter("quantum")}
            >
              Quantique (2035–2043)
            </button>
          </div>

          <div className="tcg-filter-right">
            <select
              aria-label="Filtrer par rareté"
              value={rarityFilter}
              onChange={(e) => setRarityFilter(e.target.value)}
            >
              <option value="all">Toutes raretés</option>
              <option value="commune">Commune</option>
              <option value="rare">Rare</option>
              <option value="epique">Épique</option>
              <option value="legendaire">Légendaire</option>
            </select>

            <button
              type="button"
              className="tcg-secondary-btn"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "Voir : Album complet" : "Voir : Mes cartes"}
            </button>
          </div>
        </div>

        <div className="tcg-grid">
          {visibleCards.map((card) => {
            const isUnlocked = unlocked.includes(card.code);
            return (
              <TcgCard
                key={card.code}
                card={card}
                locked={!showAll && !isUnlocked}
                onSelect={setInspectedCard}
              />
            );
          })}
        </div>
      </section>

      {inspectedCard && (
        <div
          className="tcg-modal"
          onClick={() => setInspectedCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={inspectedCard.name}
        >
          <div className="tcg-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="tcg-modal-close"
              onClick={() => setInspectedCard(null)}
              aria-label="Fermer l'aperçu"
            >
              ✕
            </button>
            <TcgCard card={inspectedCard} />
          </div>
        </div>
      )}
    </div>
  );
}