import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Artefact', 'Créature', 'Anomalie', 'Relique'],
      default: 'Artefact',
    },
    rarity: {
      type: String,
      required: true,
      enum: ['commune', 'rare', 'epique', 'legendaire'],
      default: 'commune',
    },
    power: {
      type: Number,
      required: true,
      min: 1,
      max: 100,
      default: 10,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
    },
    discoveredBy: {
      type: String,
      default: 'Conservateur inconnu',
    },
  },
  { timestamps: true }
);

const Card = mongoose.models.Card || mongoose.model('Card', cardSchema);

export default Card;