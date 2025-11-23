const express = require('express');
const router = express.Router();
const UserController = require('../Controller/UserController'); // vérifier le chemin exact

// Auth routes
router.post('/auth/register', UserController.register);
router.post('/auth/login', UserController.login);

// Game routes
const GameController = require('../Controller/GameController');
const requireAuth = require('../Middleware/requireAuth');

router.get('/games', requireAuth, GameController.getAll);
router.post('/games', requireAuth, GameController.create);
router.patch('/games/:id', requireAuth, GameController.update);
router.delete('/games/:id', requireAuth, GameController.delete);

module.exports = router;
