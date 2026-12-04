import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import PinguRopeGuide, {
  clampValue,
  computeEyeOffset,
  computeMaxDescent,
  computePendulumTarget,
  getPinguHint,
} from '../components/PinguRopeGuide.jsx';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Calculs physiques de Tux PinguRopeGuide', () => {
  it('borne correctement les valeurs numériques', () => {
    expect(clampValue(12, -7, 7)).toBe(7);
    expect(clampValue(-15, -7, 7)).toBe(-7);
    expect(clampValue(3.5, -7, 7)).toBe(3.5);
  });

  it('calcule une distance maximale de descente positive', () => {
    expect(computeMaxDescent(900)).toBe(768);
    expect(computeMaxDescent(100)).toBe(140);
    expect(computeMaxDescent(Number.NaN)).toBe(588);
  });

  it('oriente uniquement les pupilles vers la souris', () => {
    expect(computeEyeOffset(500, 300, 500, 300)).toEqual({ x: 0, y: 0 });

    const lookLeft = computeEyeOffset(500, 300, 200, 300);
    expect(lookLeft.x).toBeLessThan(0);
    expect(lookLeft.y).toBe(0);

    const lookDownRight = computeEyeOffset(500, 300, 700, 500);
    expect(lookDownRight.x).toBeGreaterThan(0);
    expect(lookDownRight.y).toBeGreaterThan(0);
  });

  it('calcule un angle de balancement réaliste et borné uniquement en mouvement', () => {
    expect(computePendulumTarget(0, 120)).toBe(0);
    expect(computePendulumTarget(0.005, 120)).toBe(0);
    expect(computePendulumTarget(Number.NaN, 120)).toBe(0);

    const downwardSway = computePendulumTarget(0.8, 200);
    expect(Math.abs(downwardSway)).toBeGreaterThan(0);
    expect(Math.abs(downwardSway)).toBeLessThanOrEqual(7);

    const fastSway = computePendulumTarget(-5, 300);
    expect(fastSway).toBeGreaterThanOrEqual(-7);
    expect(fastSway).toBeLessThanOrEqual(7);
  });

  it('adapte le message de Tux selon la profondeur de défilement', () => {
    expect(getPinguHint(0.1)).toContain('Bienvenue');
    expect(getPinguHint(0.6)).toContain('salles secrètes');
    expect(getPinguHint(0.95)).toContain('Fond des archives atteint');
  });
});

describe('Composant PinguRopeGuide', () => {
  it('suit la souris des yeux, réagit au scroll et ouvre sa bulle au clic', () => {
    render(<PinguRopeGuide />);

    fireEvent.mouseMove(window, { clientX: 250, clientY: 400 });
    window.innerHeight = 950;
    fireEvent(window, new Event('resize'));
    fireEvent.scroll(window, { target: { scrollY: 300 } });

    const pinguButton = screen.getByRole('button', { name: /Tux le pingouin Linux/i });
    expect(pinguButton.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(pinguButton);
    expect(pinguButton.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('status').textContent).toMatch(/Bienvenue/i);

    fireEvent.click(pinguButton);
    expect(pinguButton.getAttribute('aria-expanded')).toBe('false');
  });
});