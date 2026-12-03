import mongoose from 'mongoose';

const ownedCardSchema = new mongoose.Schema(
  {
    cardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Card',
      required: true,
    },
    count: {
      type: Number,
      default: 1,
      min: 1,
    },
    obtainedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const playerSchema = new mongoose.Schema(
  {
    pseudo: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 24,
    },
    credits: {
      type: Number,
      default: 300,
      min: 0,
    },
    boostersAvailable: {
      type: Number,
      default: 1,
      min: 0,
    },
    pityCounter: {
      type: Number,
      default: 0,
      min: 0,
    },
    ownedCards: {
      type: [ownedCardSchema],
      default: [],
    },
    completedQuizzes: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Player = mongoose.models.Player || mongoose.model('Player', playerSchema);

export default Player;