const express = require('express');
const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const { Jugador, Arbitro } = require('../models/Datos');
const router = express.Router();

//POST /api/usuarios/registro: crea un usuario nuevo en la colección
router.post('/registro', async (req, res) => {
  try {
    const { usuario, email, password, tipo, equipo } = req.body;
    if (!usuario || !email || !password) {
      return res.status(400).json({ mensaje: 'Faltan datos' });
    }
    if (await Usuario.findOne({ usuario })) {
      return res.status(409).json({ mensaje: 'Ese usuario ya existe' });
    }
    const hash = await bcrypt.hash(password, 10);  // ciframos la contraseña
    await Usuario.create({ usuario, email, password: hash, tipo, equipo });

    // Creamos su ficha para que aparezca en su página
    if (tipo === 'normal' || tipo === 'capitan') await Jugador.create({ nombre: usuario, equipo, usuario });
    if (tipo === 'arbitro') await Arbitro.create({ nombre: usuario, usuario });

    res.status(201).json({ mensaje: 'Usuario creado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error del servidor' });
  }
});

//POST /api/usuarios/login: busca el usuario y comprueba la contraseña
router.post('/login', async (req, res) => {
  try {
    const { usuario, password } = req.body;
    const encontrado = await Usuario.findOne({ usuario });
    const correcto = encontrado && await bcrypt.compare(password, encontrado.password);
    if (!correcto) {
      return res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
    }
    // Devolvemos los datos del usuario SIN la contraseña
    res.json({ usuario: encontrado.usuario, tipo: encontrado.tipo, equipo: encontrado.equipo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error del servidor' });
  }
});

module.exports = router;