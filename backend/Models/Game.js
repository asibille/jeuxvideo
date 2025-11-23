const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema(
  {
    titre:              { type: String, required: true },
    genre:              { type: [String], default: [] },
    plateforme:         { type: [String], default: [] },
    editeur:            { type: String },
    developpeur:        { type: String },
    annee_sortie:       { type: Number },
    metacritic_score:   { type: Number },
    temps_jeu_heures:   { type: Number, default: 0 },
    termine:            { type: Boolean, default: false },
    userId:             { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: { createdAt: 'date_ajout', updatedAt: 'date_modification' } }
);

module.exports = mongoose.model('Game', GameSchema);