import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import TcgCard from './TcgCard.jsx';
import './TcgBoosterStage.css';

export default function TcgBoosterStage({
  boostersAvailable,
  credits,
  boosterPrice,
  isBusy,
  croupier,
  drawnCards,
  onOpenBooster,
  onBuyBooster,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [stagePhase, setStagePhase] = useState('sealed');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCurrentFlipped, setIsCurrentFlipped] = useState(false);
  const [tearProgress, setTearProgress] = useState(0);

  const swipeStartXRef = useRef(null);
  const openTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const triggerOpenSequence = async () => {
    if (isBusy || boostersAvailable < 1 || stagePhase === 'opening') {
      return;
    }

    setTearProgress(100);
    setStagePhase('opening');
    const success = await onOpenBooster();
    if (!success) {
      setStagePhase('sealed');
      setTearProgress(0);
      return;
    }

    const delay = prefersReducedMotion ? 40 : 520;
    openTimerRef.current = setTimeout(() => {
      setActiveIndex(0);
      setIsCurrentFlipped(false);
      setTearProgress(0);
      setStagePhase('stack');
    }, delay);
  };

  const handleTopPointerDown = (event) => {
    if (boostersAvailable < 1 || isBusy) {
      return;
    }
    swipeStartXRef.current = event.clientX;
  };

  const handleTopPointerMove = (event) => {
    if (swipeStartXRef.current === null) {
      return;
    }
    const deltaX = Math.abs(event.clientX - swipeStartXRef.current);
    const progress = Math.min(100, Math.round((deltaX / 90) * 100));
    setTearProgress(progress);
    if (progress >= 100) {
      swipeStartXRef.current = null;
      triggerOpenSequence();
    }
  };

  const handleTopPointerUp = () => {
    if (swipeStartXRef.current !== null && tearProgress < 100) {
      setTearProgress(0);
    }
    swipeStartXRef.current = null;
  };

  const handleCardStep = () => {
    if (!isCurrentFlipped) {
      setIsCurrentFlipped(true);
      return;
    }
    if (activeIndex + 1 < drawnCards.length) {
      setActiveIndex((prev) => prev + 1);
      setIsCurrentFlipped(false);
    } else {
      setStagePhase('complete');
    }
  };

  const handleRevealAll = () => {
    setStagePhase('complete');
  };

  const handleResetToSealed = () => {
    setStagePhase('sealed');
    setActiveIndex(0);
    setIsCurrentFlipped(false);
    setTearProgress(0);
  };

  const currentCard = drawnCards[activeIndex];

  return (
    <div className="tcg-theater">
      <div className="tcg-theater-topbar">
        <div>
          <strong>Table du Croupier IA</strong>
          <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
            3 cartes aléatoires par booster
          </div>
        </div>

        <button
          type="button"
          className="tcg-btn tcg-btn--ghost"
          onClick={onBuyBooster}
          disabled={isBusy || credits < boosterPrice}
        >
          Acheter un booster ({boosterPrice} ◈)
        </button>
      </div>

      {croupier && (
        <div className="tcg-croupier-pill" role="status">
          <strong>Croupier IA :</strong> {croupier.message}
        </div>
      )}

      {/* ÉTAPE 1 & 2 : BOOSTER SCELLÉ + DÉCHIRURE */}
      {(stagePhase === 'sealed' || stagePhase === 'opening') && (
        <>
          <div className="tcg-center-stage">
            {stagePhase === 'opening' && (
              <motion.div
                className="tcg-opening-burst"
                initial={{ scale: 0.35, opacity: 0.95 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            )}

            <motion.div
              className="tcg-pack-wrapper"
              animate={
                stagePhase === 'opening'
                  ? { y: 95, opacity: 0, scale: 0.94 }
                  : { y: [0, -5, 0], opacity: 1, scale: 1 }
              }
              transition={
                stagePhase === 'opening'
                  ? { duration: 0.45, ease: 'easeIn' }
                  : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <div
                role="button"
                tabIndex={boostersAvailable > 0 && !isBusy ? 0 : -1}
                aria-label={`Ouvrir un booster (${boostersAvailable})`}
                aria-disabled={boostersAvailable < 1 || isBusy}
                className="tcg-pack-body"
                onClick={triggerOpenSequence}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    triggerOpenSequence();
                  }
                }}
              >
                <motion.div
                  className="tcg-pack-top-cap"
                  onPointerDown={handleTopPointerDown}
                  onPointerMove={handleTopPointerMove}
                  onPointerUp={handleTopPointerUp}
                  animate={
                    stagePhase === 'opening'
                      ? { y: -48, x: 22, rotate: -10, opacity: 0 }
                      : { y: 0, x: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="tcg-pack-crimp" />
                  <div className="tcg-pack-header-row">
                    <span>MUSÉE DE L’ÉTRANGE</span>
                    <span>✂</span>
                  </div>
                  <div className="tcg-tear-progress" style={{ width: `${tearProgress}%` }} />
                </motion.div>

                <div className="tcg-pack-face">
                  <div className="tcg-pack-crest" aria-hidden="true">
                    👁️
                  </div>
                  <h4 className="tcg-pack-title">Booster Mystère</h4>
                  <span className="tcg-pack-sub">3 cartes à découvrir</span>
                </div>

                <div className="tcg-pack-crimp" />
              </div>
            </motion.div>
          </div>

          <div className="tcg-stage-footer">
            <span className="tcg-action-hint">
              {stagePhase === 'opening'
                ? 'Ouverture du booster...'
                : 'Glissez sur la bande du haut ou cliquez sur le booster pour l’ouvrir'}
            </span>
            <span className="tcg-stock-hint">
              {boostersAvailable > 0
                ? `${boostersAvailable} booster(s) disponible(s)`
                : 'Aucun booster en stock — achetez-en un ci-dessus'}
            </span>
          </div>
        </>
      )}

      {/* ÉTAPE 3 : PILE DE CARTES AVEC ANIMATION ENTRE CHAQUE CARTE */}
      {stagePhase === 'stack' && currentCard && (
        <div className="tcg-center-stage">
          <div className="tcg-stack-viewport">
            {activeIndex + 2 < drawnCards.length && (
              <div
                className="tcg-stack-underlay"
                style={{ transform: 'rotate(-5deg) translate(-6px, 5px)' }}
              />
            )}
            {activeIndex + 1 < drawnCards.length && (
              <div
                className="tcg-stack-underlay"
                style={{ transform: 'rotate(4deg) translate(6px, 4px)' }}
              />
            )}

            <AnimatePresence initial={false}>
              <motion.div
                key={`stack-card-${activeIndex}`}
                className="tcg-stack-active-card"
                onClick={handleCardStep}
                initial={{ y: 24, scale: 0.92, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ x: -290, rotate: -14, opacity: 0 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
              >
                {!isCurrentFlipped ? (
                  <button
                    type="button"
                    className="tcg-card-back"
                    aria-label={`Retourner la carte ${activeIndex + 1} sur ${drawnCards.length}`}
                  >
                    <div className="tcg-card-back-crest" aria-hidden="true">
                      ?
                    </div>
                    <span className="tcg-card-back-label">Musée TCG</span>
                    <span className="tcg-card-back-step">
                      Carte {activeIndex + 1} / {drawnCards.length}
                    </span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ rotateY: -90, scale: 0.94 }}
                    animate={{ rotateY: 0, scale: 1 }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                  >
                    <TcgCard card={currentCard} isOwned />
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="tcg-stack-controls">
            <span className="tcg-stock-hint">
              {isCurrentFlipped
                ? 'Cliquez sur la carte pour passer à la suivante'
                : 'Cliquez sur la carte pour la retourner'}
            </span>

            <div style={{ display: 'flex', gap: '8px' }}>
              {isCurrentFlipped && (
                <button
                  type="button"
                  className="tcg-btn tcg-btn--ghost"
                  onClick={handleCardStep}
                >
                  {activeIndex + 1 < drawnCards.length ? 'Carte suivante' : 'Terminer'}
                </button>
              )}
              <button
                type="button"
                className="tcg-btn tcg-btn--ghost"
                onClick={handleRevealAll}
              >
                Tout afficher
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ÉTAPE 4 : VUE D'ENSEMBLE DES 3 CARTES */}
      {stagePhase === 'complete' && drawnCards.length > 0 && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '14px' }}>
            <button
              type="button"
              className="tcg-btn tcg-btn--gold"
              onClick={handleResetToSealed}
            >
              Ouvrir un autre booster
            </button>
          </div>

          <div className="tcg-drawn-grid">
            {drawnCards.map((card, index) => (
              <TcgCard
                key={`${card._id || card.code}-${index}`}
                card={card}
                isOwned
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}