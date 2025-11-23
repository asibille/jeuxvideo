const Game = require('../Models/Game');

class GameService {

  static async getAll(userId) {
    if (!userId) throw new Error('UserId manquant');
    return await Game.find({ userId }).sort({ date_ajout: -1 });
  }


  static async create(data, userId) {
    if (!userId) throw new Error('UserId manquant pour créer le jeu');

    const game = new Game({
      ...data,
      userId
    });

    return await game.save();
  }


  static async update(id, data, userId) {
    if (!userId) throw new Error('UserId manquant pour mettre à jour le jeu');

    const game = await Game.findOneAndUpdate(
      { _id: id, userId },
      { $set: data },
      { new: true }
    );

    if (!game) throw new Error('Jeu introuvable ou non autorisé');

    return game;
  }


  static async delete(id, userId) {
    if (!userId) throw new Error('UserId manquant pour supprimer le jeu');

    const game = await Game.findOneAndDelete({ _id: id, userId });

    if (!game) throw new Error('Jeu introuvable ou non autorisé');

    return game;
  }
}

module.exports = GameService;
