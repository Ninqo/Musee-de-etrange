import { useMemo, useState } from 'react';
import {
  BOOSTER_PRICE,
  PITY_MAX,
  buildOwnedMap,
  buyBooster,
  computePityProgress,
  createDemoSession,
  drawDemoBooster,
  fetchCatalog,
  loginOrCreatePlayer,
  openBooster,
} from '../services/tcgApi.js';
import TcgBoosterStage from './TcgBoosterStage.jsx';
import TcgCard from './TcgCard.jsx';
import './TcgMuseumSection.css';

const FILTER_OPTIONS = [
  { id: 'all', label: 'Toutes' },
  { id: 'commune', label: 'Communes' },
  { id: 'rare', label: 'Rares' },
  { id: 'epique', label: 'Épiques' },
  { id: 'legendaire', label: 'Légendaires' },
];

export default function TcgMuseumSection() {
  const [pseudoInput, setPseudoInput] = useState('');
  const [player, setPlayer] = useState(null);
  const [catalog, setCatalog] = useState([]);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [rarityFilter, setRarityFilter] = useState('all');
  const [drawnCards, setDrawnCards] = useState([]);
  const [croupier, setCroupier] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const ownedMap = useMemo(() => buildOwnedMap(player?.ownedCards), [player]);

  const filteredCatalog = useMemo(() => {
    if (rarityFilter === 'all') {
      return catalog;
    }
    return catalog.filter((card) => card.rarity === rarityFilter);
  }, [catalog, rarityFilter]);

  const handleStartDemo = () => {
    const demo = createDemoSession();
    setIsDemoMode(true);
    setPlayer(demo.player);
    setCatalog(demo.cards);
    setDrawnCards([]);
    setCroupier({
      mood: 'standard',
      message: 'Mode Démo actif : glisse sur le haut du booster ou touche-le pour l’ouvrir.',
    });
    setErrorMessage('');
  };

  const handleConnect = async (event) => {
    event.preventDefault();
    const trimmed = pseudoInput.trim();
    if (!trimmed) {
      setErrorMessage('Entrez un pseudo de conservateur (2 à 24 caractères).');
      return;
    }

    setIsBusy(true);
    setErrorMessage('');
    try {
      const [playerData, catalogData] = await Promise.all([
        loginOrCreatePlayer(trimmed),
        fetchCatalog(),
      ]);
      setIsDemoMode(false);
      setPlayer(playerData.player);
      setCatalog(catalogData.cards || []);
      setDrawnCards([]);
      setCroupier(null);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsBusy(false);
    }
  };

  const handleBuyBooster = async () => {
    if (!player || player.credits < BOOSTER_PRICE) {
      return;
    }
    if (isDemoMode) {
      setPlayer((prev) => ({
        ...prev,
        credits: prev.credits - BOOSTER_PRICE,
        boostersAvailable: prev.boostersAvailable + 1,
      }));
      return;
    }

    setIsBusy(true);
    setErrorMessage('');
    try {
      const updated = await buyBooster(player.pseudo);
      setPlayer((prev) => ({
        ...prev,
        credits: updated.credits,
        boostersAvailable: updated.boostersAvailable,
      }));
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsBusy(false);
    }
  };

  const handleOpenBooster = async () => {
    if (!player || player.boostersAvailable < 1) {
      return false;
    }
    setErrorMessage('');

    if (isDemoMode) {
      const result = drawDemoBooster(player.ownedCards);
      setDrawnCards(result.drawnCards);
      setCroupier(result.croupier);
      setPlayer((prev) => ({
        ...prev,
        boostersAvailable: prev.boostersAvailable - 1,
        pityCounter: result.pityCounter,
        ownedCards: result.ownedCards,
      }));
      return true;
    }

    setIsBusy(true);
    try {
      const result = await openBooster(player.pseudo);
      setDrawnCards(result.drawnCards || []);
      setCroupier(result.croupier || null);
      setPlayer((prev) => ({
        ...prev,
        boostersAvailable: result.boostersAvailable,
        pityCounter: result.pityCounter,
        ownedCards: result.ownedCards,
      }));
      return true;
    } catch (error) {
      setErrorMessage(error.message);
      return false;
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <section className="tcg-section" aria-labelledby="tcg-section-title">
      <div className="tcg-header">
        <div>
          <h2 id="tcg-section-title" className="tcg-title">
            Archives TCG &amp; Ouverture de Boosters
          </h2>
          <p className="tcg-subtitle">
            Collectionnez les anomalies du Musée de l’Étrange grâce aux boosters scellés.
          </p>
        </div>

        <form className="tcg-login-form" onSubmit={handleConnect}>
          <input
            type="text"
            className="tcg-input"
            placeholder="Pseudo conservateur..."
            value={pseudoInput}
            onChange={(event) => setPseudoInput(event.target.value)}
            aria-label="Pseudo du joueur"
          />
          <button type="submit" className="tcg-btn" disabled={isBusy}>
            {player && !isDemoMode ? 'Changer de profil' : 'Entrer dans l’archive'}
          </button>
          <button
            type="button"
            className="tcg-btn tcg-btn--ghost"
            onClick={handleStartDemo}
            disabled={isBusy}
          >
            Tester en mode démo
          </button>
        </form>
      </div>

      {errorMessage && (
        <div className="tcg-error" role="alert">
          {errorMessage}
        </div>
      )}

      {player && (
        <>
          <div className="tcg-hud">
            <div className="tcg-stat-box">
              <span className="tcg-stat-label">Conservateur</span>
              <span className="tcg-stat-value">{player.pseudo}</span>
            </div>
            <div className="tcg-stat-box">
              <span className="tcg-stat-label">Crédits</span>
              <span className="tcg-stat-value">{player.credits} ◈</span>
            </div>
            <div className="tcg-stat-box">
              <span className="tcg-stat-label">Boosters prêts</span>
              <span className="tcg-stat-value">{player.boostersAvailable}</span>
            </div>
            <div className="tcg-stat-box">
              <span className="tcg-stat-label">
                Garantie Légendaire ({player.pityCounter}/{PITY_MAX})
              </span>
              <div className="tcg-pity-bar">
                <div
                  className="tcg-pity-fill"
                  style={{ width: `${computePityProgress(player.pityCounter)}%` }}
                />
              </div>
            </div>
          </div>

          <TcgBoosterStage
            boostersAvailable={player.boostersAvailable}
            credits={player.credits}
            boosterPrice={BOOSTER_PRICE}
            isBusy={isBusy}
            croupier={croupier}
            drawnCards={drawnCards}
            onOpenBooster={handleOpenBooster}
            onBuyBooster={handleBuyBooster}
          />

          <div>
            <div className="tcg-collection-header">
              <h3 style={{ margin: 0 }}>
                Grimoire du Musée ({ownedMap.size}/{catalog.length} découvertes)
              </h3>
              <div className="tcg-filters" role="group" aria-label="Filtrer les cartes par rareté">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={`tcg-filter-btn ${
                      rarityFilter === option.id ? 'tcg-filter-btn--active' : ''
                    }`}
                    onClick={() => setRarityFilter(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tcg-catalog-grid">
              {filteredCatalog.map((card) => {
                const count = ownedMap.get(String(card._id)) || 0;
                return (
                  <TcgCard
                    key={card._id || card.code}
                    card={card}
                    isRevealed
                    isOwned={count > 0}
                    duplicateCount={count}
                  />
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}