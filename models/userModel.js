const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Le nom est obligatoire'], trim: true },
  email: {
    type: String,
    required: [true, "L'email est obligatoire"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Format email invalide']
  },
  password: {
    type: String,
    required: [true, 'Le mot de passe est obligatoire'],
    minlength: [6, 'Le mot de passe doit contenir au moins 6 caracteres']
  },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  age: { type: Number, min: [4, "L'age minimum autorise est de 4 ans"] },
  bio: { type: String, maxlength: [200, 'La biographie ne peut pas depasser 200 caracteres'] },
  phone: { type: String, match: [/^\d{8}$/, 'Numero de 8 chiffres requis'] }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
