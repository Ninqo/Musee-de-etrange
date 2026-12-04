import express from 'express';
import mongoose from 'mongoose';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import 'dotenv/config';

import Card from './_lib/models/Card.js';
import Player from './_lib/models/Player.js';
import {
  BOOSTER_COST,
  validatePseudo,
  drawBoosterCards,
  calculateQuizReward,
} from './_lib/boosterLogic.js';
import { seedCardsIfEmpty } from './_lib/seed.js';

const app = express();
app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '50kb' }));

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Trop de requêtes, réessayez dans une minute.' },
});

app.use('/api', apiLimiter);

async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Variable MONGODB_URI manquante dans l’environnement.');
  }
  if (!globalThis._mongooseConnectionPromise) {
    globalThis._mongooseConnectionPromise = mongoose.connect(uri).then(async (conn) => {
      await seedCardsIfEmpty();
      return conn;
    });
  }
  await globalThis._mongooseConnectionPromise;
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'standby',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/cards', async (_req, res, next) => {
  try {
    await connectDatabase();
    const cards = await Card.find({}).sort({ code: 1 }).lean();
    res.json({ cards });
  } catch (error) {
    next(error);
  }
});

app.post('/api/players', async (req, res, next) => {
  try {
    const validation = validatePseudo(req.body?.pseudo);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    await connectDatabase();
    let player = await Player.findOne({ pseudo: validation.value }).populate('ownedCards.cardId');
    if (!player) {
      player = await Player.create({ pseudo: validation.value });
      player = await Player.findById(player._id).populate('ownedCards.cardId');
    }

    return res.status(200).json({ player });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/players/:pseudo', async (req, res, next) => {
  try {
    const validation = validatePseudo(req.params.pseudo);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    await connectDatabase();
    const player = await Player.findOne({ pseudo: validation.value }).populate('ownedCards.cardId');
    if (!player) {
      return res.status(404).json({ error: 'Joueur introuvable.' });
    }

    return res.json({ player });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/boosters/buy', async (req, res, next) => {
  try {
    const validation = validatePseudo(req.body?.pseudo);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    await connectDatabase();
    const player = await Player.findOne({ pseudo: validation.value });
    if (!player) {
      return res.status(404).json({ error: 'Joueur introuvable.' });
    }
    if (player.credits < BOOSTER_COST) {
      return res.status(400).json({ error: 'Crédits insuffisants pour acheter un booster.' });
    }

    player.credits -= BOOSTER_COST;
    player.boostersAvailable += 1;
    await player.save();

    return res.json({
      credits: player.credits,
      boostersAvailable: player.boostersAvailable,
    });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/boosters/open', async (req, res, next) => {
  try {
    const validation = validatePseudo(req.body?.pseudo);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    await connectDatabase();
    const player = await Player.findOne({ pseudo: validation.value });
    if (!player) {
      return res.status(404).json({ error: 'Joueur introuvable.' });
    }
    if (player.boostersAvailable < 1) {
      return res.status(400).json({ error: 'Aucun booster disponible à ouvrir.' });
    }

    const catalog = await Card.find({}).lean();
    const { cards, nextPity, croupier } = drawBoosterCards(catalog, player.pityCounter);

    player.boostersAvailable -= 1;
    player.pityCounter = nextPity;

    for (const drawn of cards) {
      const existingEntry = player.ownedCards.find(
        (entry) => String(entry.cardId) === String(drawn._id)
      );
      if (existingEntry) {
        existingEntry.count += 1;
      } else {
        player.ownedCards.push({ cardId: drawn._id, count: 1 });
      }
    }

    await player.save();
    const populatedPlayer = await Player.findById(player._id).populate('ownedCards.cardId');

    return res.json({
      drawnCards: cards,
      croupier,
      boostersAvailable: populatedPlayer.boostersAvailable,
      pityCounter: populatedPlayer.pityCounter,
      ownedCards: populatedPlayer.ownedCards,
    });
  } catch (error) {
    return next(error);
  }
});

app.post('/api/porte-cyber/verifier', async (req, res) => {
    const { code } = req.body;
    const expectedCode = process.env.SECRECT_FLAG;

    if (!code || typeof code !== "string") {
        return res.status(400).json({
            success: false,
            message: "Veuillez entrer un code"
        });
    }

    // Eviter les failles temporelles
    const inputBuffer = Buffer.from(code.trim());
    const expectedBuffer = Buffer.from(expectedCode);

    const isMatch = inputBuffer.length === expectedBuffer.length && crypto.timingSageEqual(inputBuffer, expectedBuffer);

    if (isMatch) {
        return res.status(200).json({
            success: true,
            message: "Code validé ! Accès autorisé."
        });
    }

    return res.status(401).json({
        success: false,
        message: "Code incorrect."
    });
});

app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? 'Erreur interne du serveur.' : err.message,
  });
});

export default app;