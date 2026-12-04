import { describe, it, expect, vi, afterEach } from 'vitest';
import { act, cleanup, render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import {
  buildOwnedMap,
  computePityProgress,
  createDemoSession,
  drawDemoBooster,
  getRarityMeta,
} from '../services/tcgApi.js';
import TcgMuseumSection from '../components/TcgMuseumSection.jsx';

const MOCK_CARDS = [
  {
    _id: 'c1',
    code: 'MUSEE-001',
    name: 'Horloge à Treize Heures',
    category: 'Artefact',
    rarity: 'commune',
    power: 15,
    description: 'Ses aiguilles reculent.',
    discoveredBy: 'Salle des Pendules',
  },
  {
    _id: 'c2',
    code: 'MUSEE-011',
    name: 'Œil d’Obsidienne du Croupier',
    category: 'Anomalie',
    rarity: 'legendaire',
    power: 95,
    description: 'Perçoit chaque probabilité.',
    discoveredBy: 'Chambre Haute',
  },
];

function mockJsonResponse(body, ok = true) {
  return Promise.resolve({
    ok,
    json: () => Promise.resolve(body),
  });
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('Utilitaires tcgApi', () => {
  it('retourne les métadonnées de rareté et calcule la jauge de pity', () => {
    expect(getRarityMeta('legendaire').label).toBe('Légendaire');
    expect(getRarityMeta('inconnue').label).toBe('Commune');
    expect(computePityProgress(3)).toBe(60);
    expect(computePityProgress(10)).toBe(100);
  });

  it('construit la table des cartes possédées et génère une session démo', () => {
    const map = buildOwnedMap([
      { cardId: { _id: 'c1' }, count: 2 },
      { cardId: 'c2', count: 1 },
    ]);
    expect(map.get('c1')).toBe(2);
    expect(map.get('c2')).toBe(1);
    expect(buildOwnedMap(null).size).toBe(0);

    const demo = createDemoSession();
    expect(demo.player.boostersAvailable).toBe(2);
    const draw = drawDemoBooster(demo.player.ownedCards);
    expect(draw.drawnCards).toHaveLength(3);
  });
});

describe('Composant TcgMuseumSection & TcgBoosterStage', () => {
  it('ouvre un booster en mode démo, enchaîne les cartes et affiche le tirage', async () => {
    vi.useFakeTimers();
    render(<TcgMuseumSection />);

    fireEvent.click(screen.getByRole('button', { name: /Tester en mode démo/i }));
    expect(screen.getByText(/Conservateur_Demo/i)).toBeTruthy();

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Ouvrir un booster \(2\)/i }));
    });
    expect(screen.getByText(/Ouverture du booster\.\.\./i)).toBeTruthy();

    await act(async () => {
      vi.advanceTimersByTime(600);
    });

    fireEvent.click(screen.getByRole('button', { name: /Retourner la carte 1 sur 3/i }));
    fireEvent.click(screen.getByRole('button', { name: /Carte suivante/i }));
    expect(screen.getByRole('button', { name: /Retourner la carte 2 sur 3/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Tout afficher/i }));
    fireEvent.click(screen.getByRole('button', { name: /Ouvrir un autre booster/i }));

    fireEvent.click(screen.getByRole('button', { name: /Acheter un booster/i }));
    expect(screen.getByText(/200 ◈/i)).toBeTruthy();
  });

  it('permet de se connecter via l’API, ouvrir par glissement, révéler et filtrer', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation((url) => {
      if (url === '/api/players') {
        return mockJsonResponse({
          player: {
            pseudo: 'Ninqo',
            credits: 300,
            boostersAvailable: 1,
            pityCounter: 2,
            ownedCards: [{ cardId: MOCK_CARDS[0], count: 1 }],
          },
        });
      }
      if (url === '/api/cards') {
        return mockJsonResponse({ cards: MOCK_CARDS });
      }
      if (url === '/api/boosters/open') {
        return mockJsonResponse({
          drawnCards: [MOCK_CARDS[0], MOCK_CARDS[1], MOCK_CARDS[0]],
          croupier: {
            mood: 'jackpot',
            message: 'Une relique légendaire émerge des archives !',
          },
          boostersAvailable: 0,
          pityCounter: 0,
          ownedCards: [
            { cardId: MOCK_CARDS[0], count: 3 },
            { cardId: MOCK_CARDS[1], count: 1 },
          ],
        });
      }
      if (url === '/api/boosters/buy') {
        return mockJsonResponse({ credits: 200, boostersAvailable: 1 });
      }
      return mockJsonResponse({ error: 'Route inconnue' }, false);
    });

    const { container } = render(<TcgMuseumSection />);

    fireEvent.click(screen.getByRole('button', { name: /Entrer dans l’archive/i }));
    expect(screen.getByRole('alert').textContent).toMatch(/Entrez un pseudo/i);

    fireEvent.change(screen.getByLabelText(/Pseudo du joueur/i), {
      target: { value: 'Ninqo' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Entrer dans l’archive/i }));

    await waitFor(() => {
      expect(screen.getByText(/Grimoire du Musée \(1\/2 découvertes\)/i)).toBeTruthy();
    });

    const topCap = container.querySelector('.tcg-pack-top-cap');
    fireEvent.pointerDown(topCap, { clientX: 100 });
    fireEvent.pointerMove(topCap, { clientX: 220 });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Tout afficher/i })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: /Tout afficher/i }));
    expect(screen.getByText(/Grimoire du Musée \(2\/2 découvertes\)/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Acheter un booster/i }));
    await waitFor(() => {
      expect(screen.getByText(/200 ◈/i)).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Légendaires' }));
    const catalogGrid = container.querySelector('.tcg-catalog-grid');
    expect(within(catalogGrid).queryByText('Horloge à Treize Heures')).toBeNull();
    expect(within(catalogGrid).getByText('Œil d’Obsidienne du Croupier')).toBeTruthy();
    expect(fetchSpy).toHaveBeenCalled();
  });

  it('affiche un message d’erreur si l’API rejette la connexion', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      mockJsonResponse({ error: 'Pseudo invalide.' }, false)
    );

    render(<TcgMuseumSection />);
    fireEvent.change(screen.getByLabelText(/Pseudo du joueur/i), {
      target: { value: '!' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Entrer dans l’archive/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent).toBe('Pseudo invalide.');
    });
  });
});