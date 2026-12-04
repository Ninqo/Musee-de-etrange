import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import './PinguRopeGuide.css';

const TOP_OFFSET = 26;
const PINGU_HEIGHT = 108;
const GRIP_PIVOT_X = 48;
const GRIP_PIVOT_Y = 54;
const MAX_SWAY_DEG = 7;

export function computeMaxDescent(viewportHeight) {
  const safeHeight = Number.isFinite(viewportHeight) ? viewportHeight : 720;
  return Math.max(140, safeHeight - PINGU_HEIGHT - 24);
}

export function clampValue(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function computeEyeOffset(headX, headY, mouseX, mouseY) {
  const dx = mouseX - headX;
  const dy = mouseY - headY;
  const distance = Math.hypot(dx, dy);
  if (distance < 1) {
    return { x: 0, y: 0 };
  }
  const maxRadius = 3.2;
  const factor = Math.min(distance / 150, 1) * maxRadius;
  return {
    x: Number(((dx / distance) * factor).toFixed(2)),
    y: Number(((dy / distance) * factor).toFixed(2)),
  };
}

export function computePendulumTarget(velocity, yPosition) {
  const safeVelocity = Number.isFinite(velocity) ? velocity : 0;
  const speed = Math.abs(safeVelocity);
  if (speed < 0.01) {
    return 0;
  }

  const inertiaTilt = clampValue(safeVelocity * 4.5, -4.5, 4.5);
  const weightShift = Math.sin(yPosition * 0.045) * Math.min(speed * 5, 3);
  return Number(clampValue(inertiaTilt + weightShift, -MAX_SWAY_DEG, MAX_SWAY_DEG).toFixed(2));
}

export function getPinguHint(progress) {
  if (progress >= 0.9) {
    return 'Fond des archives atteint ! Clique sur « Remonter » pour grimper la corde.';
  }
  if (progress >= 0.5) {
    return 'Tu explores les salles secrètes du Musée de l’Étrange.';
  }
  return 'Bienvenue ! Scrolle vers le bas pour descendre le long de la corde.';
}

function TuxBodySvg({ eyeOffset }) {
  return (
    <svg
      width="96"
      height="108"
      viewBox="0 0 130 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="65" cy="84" rx="34" ry="44" fill="#111827" />
      <circle cx="65" cy="39" r="24" fill="#111827" />
      <ellipse cx="65" cy="88" rx="23" ry="33" fill="#F8FAFC" />

      <ellipse cx="56" cy="34" rx="6.5" ry="8.5" fill="#FFFFFF" />
      <ellipse cx="74" cy="34" rx="6.5" ry="8.5" fill="#FFFFFF" />

      <circle cx={56 + eyeOffset.x} cy={34 + eyeOffset.y} r="3.3" fill="#0F172A" />
      <circle cx={74 + eyeOffset.x} cy={34 + eyeOffset.y} r="3.3" fill="#0F172A" />
      <circle cx={57 + eyeOffset.x} cy={32.6 + eyeOffset.y} r="1.1" fill="#FFFFFF" />
      <circle cx={75 + eyeOffset.x} cy={32.6 + eyeOffset.y} r="1.1" fill="#FFFFFF" />

      <path
        d="M52 44C52 40.5 78 40.5 78 44C78 49.5 71 54 65 54C59 54 52 49.5 52 44Z"
        fill="#F59E0B"
      />
      <path
        d="M55 45.5C60 48 70 48 75 45.5"
        stroke="#B45309"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <ellipse cx="48" cy="128" rx="14" ry="7" transform="rotate(-10 48 128)" fill="#F59E0B" />
      <ellipse cx="82" cy="128" rx="14" ry="7" transform="rotate(10 82 128)" fill="#F59E0B" />
    </svg>
  );
}

function TuxHandsSvg() {
  return (
    <svg
      width="96"
      height="108"
      viewBox="0 0 130 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 67C28 77 44 82 64 73"
        stroke="#1F2937"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="64" cy="73" r="5.5" fill="#374151" />

      <path
        d="M98 67C102 77 86 82 66 76"
        stroke="#111827"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="66" cy="76" r="5.5" fill="#1F2937" />
    </svg>
  );
}

export default function PinguRopeGuide() {
  const prefersReducedMotion = useReducedMotion();
  const [maxDescent, setMaxDescent] = useState(() =>
    computeMaxDescent(typeof window !== 'undefined' ? window.innerHeight : 720)
  );
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  const containerRef = useRef(null);
  const hasMovedMouseRef = useRef(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentYRef = useRef(TOP_OFFSET);
  const settleTimerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  const activeProgress = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const y = useTransform(activeProgress, [0, 1], [TOP_OFFSET, maxDescent]);
  const ropeHeight = useTransform(activeProgress, [0, 1], [TOP_OFFSET + 68, maxDescent + 68]);

  const scrollVelocity = useVelocity(activeProgress);
  const rawSwayAngle = useMotionValue(0);
  const pendulumAngle = useSpring(rawSwayAngle, {
    stiffness: 85,
    damping: 11,
    mass: 1.1,
  });

  useEffect(() => {
    const updateEyes = () => {
      if (!hasMovedMouseRef.current) {
        return;
      }
      const rect = containerRef.current?.getBoundingClientRect();
      const headX = rect ? rect.left + rect.width / 2 : window.innerWidth - 66;
      const headY = currentYRef.current + 26;
      setEyeOffset(computeEyeOffset(headX, headY, mouseRef.current.x, mouseRef.current.y));
    };

    const handleMouseMove = (event) => {
      hasMovedMouseRef.current = true;
      mouseRef.current = { x: event.clientX, y: event.clientY };
      updateEyes();
    };

    const handleResize = () => {
      setMaxDescent(computeMaxDescent(window.innerHeight));
      updateEyes();
    };

    const unsubscribeY = y.on('change', (latestY) => {
      currentYRef.current = latestY;
      updateEyes();
    });

    const unsubscribeVelocity = scrollVelocity.on('change', (latestVelocity) => {
      if (prefersReducedMotion) {
        rawSwayAngle.set(0);
        return;
      }
      rawSwayAngle.set(computePendulumTarget(latestVelocity, currentYRef.current));
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
      }
      settleTimerRef.current = setTimeout(() => {
        rawSwayAngle.set(0);
      }, 140);
    });

    const unsubscribeScroll = scrollYProgress.on('change', (latest) => {
      setScrollPercent(Math.round(latest * 100));
    });

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribeY();
      unsubscribeVelocity();
      unsubscribeScroll();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
      }
    };
  }, [prefersReducedMotion, rawSwayAngle, scrollVelocity, scrollYProgress, y]);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      ref={containerRef}
      className="pingu-guide-container"
      aria-label="Guide Linux Pingu sur corde"
    >
      <div className="pingu-anchor" />
      <div className="pingu-rope-guide-line" />
      <motion.div className="pingu-rope-active" style={{ height: ropeHeight }} />

      <motion.div
        className="pingu-climber-stack"
        style={{
          y,
          rotate: prefersReducedMotion ? 0 : pendulumAngle,
          transformOrigin: `${GRIP_PIVOT_X}px ${GRIP_PIVOT_Y}px`,
        }}
      >
        <div className="pingu-body-layer">
          <TuxBodySvg eyeOffset={eyeOffset} />
        </div>

        <div className="pingu-hands-layer">
          {isBubbleOpen && (
            <div className="pingu-bubble" role="status">
              <div className="pingu-bubble-header">
                <span>Tux — Guide Libre</span>
                <span>{scrollPercent}%</span>
              </div>
              <p style={{ margin: 0 }}>{getPinguHint(scrollPercent / 100)}</p>
              {scrollPercent > 15 && (
                <button type="button" className="pingu-top-btn" onClick={handleScrollTop}>
                  Remonter en haut ↑
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            className="pingu-button"
            onClick={() => setIsBubbleOpen((prev) => !prev)}
            aria-expanded={isBubbleOpen}
            aria-label={`Tux le pingouin Linux, descente à ${scrollPercent} pour cent`}
            title="Cliquer pour parler à Tux"
          >
            <TuxHandsSvg />
          </button>
        </div>
      </motion.div>
    </aside>
  );
}