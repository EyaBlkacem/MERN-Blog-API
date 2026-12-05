const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '1d' });

const registerUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Nom, email et mot de passe requis' });
    if (password.length < 6) return res.status(400).json({ message: 'Le mot de passe doit comporter au moins 6 caracteres' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: 'Cet email est deja utilise' });
    const hashedPassword = await bcrypt.hash(password, await bcrypt.genSalt(10));
    const user = await User.create({ name, email: normalizedEmail, password: hashedPassword, age, role: 'user' });
    return res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id, user.role) });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    if (err.code === 11000) return res.status(409).json({ message: 'Cet email est deja utilise' });
    return res.status(500).json({ message: 'Erreur serveur' });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe requis' });
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Identifiants invalides' });
    return res.status(200).json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id, user.role) });
  } catch (err) { return res.status(500).json({ message: 'Erreur serveur' }); }
};

const getUserProfile = async (req, res) => res.status(200).json(req.user);

const getAllUsers = async (req, res) => {
  try { return res.status(200).json(await User.find().select('-password')); }
  catch (err) { return res.status(500).json({ message: 'Erreur serveur' }); }
};

const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) return res.status(400).json({ message: 'Ancien et nouveau mot de passe requis' });
    if (newPassword.length < 6) return res.status(400).json({ message: 'Le nouveau mot de passe doit contenir au moins 6 caracteres' });
    const user = await User.findById(req.user._id);
    if (!user) return res.status(401).json({ message: 'Utilisateur non autorise' });
    if (!(await bcrypt.compare(oldPassword, user.password))) return res.status(401).json({ message: 'Ancien mot de passe incorrect' });
    user.password = await bcrypt.hash(newPassword, await bcrypt.genSalt(10));
    await user.save();
    return res.status(200).json({ message: 'Mot de passe mis a jour avec succes' });
  } catch (err) { return res.status(500).json({ message: 'Erreur serveur' }); }
};

// Admin-only route: this handler is protected by protect + adminOnly in userRoutes.
const updateUserRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouve' });
    user.role = 'admin';
    await user.save();
    return res.status(200).json({ _id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ message: 'Identifiant invalide' });
    return res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { registerUser, loginUser, getUserProfile, getAllUsers, updatePassword, updateUserRole };
