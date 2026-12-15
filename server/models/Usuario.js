const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  usuario: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, trim: true },
  password: { type: String, required: true },  // aquí se guarda cifrada, nunca en claro
  tipo: { type: String, enum: ['admin', 'normal', 'capitan', 'arbitro'], default: 'normal' },
  equipo: { type: String, default: '' }
});

module.exports = mongoose.model('Usuario', usuarioSchema, 'usuarios');