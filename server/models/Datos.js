const mongoose = require('mongoose');

const opciones = {
  versionKey: false,
  toJSON: { transform: (doc, ret) => { ret.id = ret._id; delete ret._id; } }
};

const Equipo = mongoose.model('Equipo', new mongoose.Schema({
  nombre: { type: String, required: true }, competicion: String, capitan: String
}, opciones), 'equipos');

const Jugador = mongoose.model('Jugador', new mongoose.Schema({
  nombre: { type: String, required: true }, equipo: String, posicion: String, edad: Number, usuario: String
}, opciones), 'jugadores');

const Arbitro = mongoose.model('Arbitro', new mongoose.Schema({
  nombre: { type: String, required: true }, deporte: String, nivel: String, experiencia: Number, usuario: String
}, opciones), 'arbitros');

module.exports = { Equipo, Jugador, Arbitro };