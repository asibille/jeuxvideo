const GameService = require('../Service/GameService');

class GameController {

  static async getAll(req, res) {
    try {
      const games = await GameService.getAll(req.user.id);
      res.json(games);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  static async create(req, res) {
    try {
      const { titre } = req.body;

      if (!titre?.trim()) {
        return res.status(400).json({ error: 'Le titre du jeu est obligatoire.' });
      }

      const game = await GameService.create(req.body, req.user.id);
      res.status(201).json(game);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  static async update(req, res) {
    try {
      const { titre } = req.body;

      if (!titre?.trim()) {
        return res.status(400).json({ error: 'Le titre est requis.' });
      }

      const game = await GameService.update(req.params.id, req.body, req.user.id);
      res.json(game);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  static async delete(req, res) {
    try {
      await GameService.delete(req.params.id, req.user.id);
      res.json({ message: "Jeu supprimé" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}

module.exports = GameController;
