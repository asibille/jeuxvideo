const User = require('../Models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const SECRET = process.env.JWT_SECRET;
if (!SECRET) throw new Error("JWT_SECRET non défini dans le .env");

class UserService {
  static async register(email, password) {
    if (!email || !password) throw new Error("Email et mot de passe requis");

    const normalizedEmail = email.toLowerCase();
    const exists = await User.findOne({ email: normalizedEmail });
    if (exists) throw new Error('Email déjà utilisé');

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email: normalizedEmail, password: hash });

    // ✔ AJOUT EMAIL DANS LE TOKEN
    const token = jwt.sign(
      { id: user._id, email: user.email },
      SECRET,
      { expiresIn: '1d' }
    );

    console.log(`✅ Nouvel utilisateur créé : ${normalizedEmail}`);

    return { user: { email: user.email, id: user._id }, token };
  }

  static async login(email, password) {
    if (!email || !password) throw new Error("Email et mot de passe requis");

    const normalizedEmail = email.toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) throw new Error('Utilisateur introuvable');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error('Mot de passe incorrect');

    // ✔ AJOUT EMAIL DANS LE TOKEN
    const token = jwt.sign(
      { id: user._id, email: user.email },
      SECRET,
      { expiresIn: '1d' }
    );

    console.log(`✅ Utilisateur connecté : ${normalizedEmail}`);

    return { user: { email: user.email, id: user._id }, token };
  }

  static async getUserById(id) {
    return User.findById(id).select('-password');
  }
}

module.exports = UserService;
