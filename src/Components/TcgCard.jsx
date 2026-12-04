import { useState } from "react";
import "../styles/TcgCard.css";

const RARITY_CONFIG = {
  commune: {
    label: "Commune",
    stars: "★",
  },
  rare: {
    label: "Rare",
    stars: "★★",
  },
  epique: {
    label: "Épique",
    stars: "★★★",
  },
  legendaire: {
    label: "Légendaire",
    stars: "★★★★",
  },
};

const KNOWN_CARD_IMAGES = {
  "MUSEE-001": "/Carte-iphone.jpg",
  "MUSEE-002": "/Carte-bitcoin.jpg",
  "MUSEE-003": "/Carte-higgs.jpg",
  "MUSEE-004": "/Carte-visio.jpg",
  "MUSEE-005": "/Carte-gpt.jpg",
  "MUSEE-006": "/Carte-gemini.jpg",
  "MUSEE-007": "/Carte-alphafold.jpg",
  "MUSEE-008": "/Carte-singularite.jpg",
  "MUSEE-009": "/Carte-iaQuantique.jpg",
  "MUSEE-010": "/Carte-Quantique.jpg",
  "MUSEE-011": "/Carte-nvMetier.jpg",
  "MUSEE-012": "/Carte-fusionNuc.jpg",
  "MUSEE-013": "/Carte-cancer.jpg",
};

function getEraInfo(code = "") {
  const num = parseInt(code.replace(/\D/g, ""), 10) || 1;
  if (num <= 4) return { id: "era-genesis", name: "Genèse · 2007–2020" };
  if (num <= 8) return { id: "era-ai", name: "Ère IA · 2022–2030" };
  return { id: "era-quantum", name: "Quantique · 2035–2043" };
}

export default function TcgCard({ card, onSelect, locked = false }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [imgError, setImgError] = useState(false);

  const rarityKey = (card.rarity || "commune").toLowerCase();
  const rarityMeta = RARITY_CONFIG[rarityKey] || RARITY_CONFIG.commune;
  const era = getEraInfo(card.code);

  const yearMatch = card.name?.match(/^(\d{4})\s+(.*)$/);
  const year = yearMatch ? yearMatch[1] : "";
  const title = yearMatch ? yearMatch[2] : card.name;
  const imageSrc = card.image || KNOWN_CARD_IMAGES[card.code] || "";

  const handleMouseMove = (e) => {
    if (locked) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <article
      className={`tcg-card rarity-${rarityKey} ${era.id} ${locked ? "is-locked" : ""}`}
      style={{
        "--rx": `${tilt.rx}deg`,
        "--ry": `${tilt.ry}deg`,
        "--gx": `${tilt.gx}%`,
        "--gy": `${tilt.gy}%`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => !locked && onSelect && onSelect(card)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !locked && onSelect) {
          e.preventDefault();
          onSelect(card);
        }
      }}
    >
      <div className="tcg-card-frame">
        <div className="tcg-card-shine" aria-hidden="true" />

        <div className="tcg-card-top">
          <div className="tcg-card-ids">
            <span className="tcg-card-code">{card.code}</span>
            {year && <span className="tcg-card-year">{year}</span>}
          </div>
          <div className="tcg-card-pwr">
            <span>PWR</span>
            <strong>{card.power}</strong>
          </div>
        </div>

        <div className="tcg-card-artwork">
          {imageSrc && !imgError ? (
            <img
              src={imageSrc}
              alt={card.name}
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="tcg-card-placeholder">
              <span>{card.code}</span>
              <small>Illustration en attente</small>
            </div>
          )}

          <span className="tcg-card-era-badge">{era.name}</span>

          {locked && (
            <div className="tcg-card-locked-layer">
              <span>À débloquer</span>
            </div>
          )}
        </div>

        <div className="tcg-card-content">
          <div className="tcg-card-heading">
            <h3 className="tcg-card-title">{title}</h3>
            <span className={`tcg-rarity-tag tag-${rarityKey}`}>
              {rarityMeta.stars} {rarityMeta.label}
            </span>
          </div>
          <p className="tcg-card-description">{card.description}</p>
        </div>

        <div className="tcg-card-bottom">
          <span>Musée Numérique</span>
          <span>Édition 2026</span>
        </div>
      </div>
    </article>
  );
}