import { motion } from 'framer-motion';
import { getRarityMeta } from '../services/tcgApi.js';
import './TcgCard.css';

function CategoryGlyph({ category }) {
  const symbolMap = {
    Artefact: '⏳',
    Créature: '🐧',
    Anomalie: '🔮',
    Relique: '🗝️',
  };
  return (
    <div className="tcg-card-fallback-icon" aria-hidden="true">
      <span style={{ fontSize: '2.4rem', lineHeight: 1 }}>
        {symbolMap[category] || '✨'}
      </span>
    </div>
  );
}

export default function TcgCard({
  card,
  isOwned = true,
  duplicateCount = 0,
}) {
  const rarityMeta = getRarityMeta(card.rarity);

  if (!isOwned) {
    return (
      <article className="tcg-card tcg-card--locked" aria-label={`Carte verrouillée ${card.code}`}>
        <div className="tcg-card-header">
          <span className="tcg-card-rarity">{rarityMeta.label}</span>
          <span className="tcg-card-count">x0</span>
        </div>

        <div className="tcg-card-visual">
          <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#64748b' }}>?</span>
        </div>

        <div className="tcg-card-name-bar">
          <h4 className="tcg-card-name">Carte inconnue</h4>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      className={`tcg-card tcg-card--${card.rarity}`}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="tcg-card-header">
        <span className="tcg-card-rarity">{rarityMeta.label}</span>
        {duplicateCount > 1 && <span className="tcg-card-count">x{duplicateCount}</span>}
      </div>

      <div className="tcg-card-visual">
        {card.imageUrl ? (
          <img src={card.imageUrl} alt={card.name} className="tcg-card-img" />
        ) : (
          <CategoryGlyph category={card.category} />
        )}
      </div>

      <div className="tcg-card-name-bar">
        <h4 className="tcg-card-name">{card.name}</h4>
      </div>
    </motion.article>
  );
}