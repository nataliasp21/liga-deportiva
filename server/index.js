require('dotenv').config({path: __dirname + '/.env'});
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const crud = require('./routes/crud');
const { Equipo, Jugador, Arbitro } = require('./models/Datos');

const app = express();
app.use(cors());
app.use(express.json());  //permite leer el JSON que envía Angular

// Rutas de la API
app.get('/api/salud', (req, res) => res.json({ ok: true }));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/equipos', crud(Equipo, ['nombre', 'competicion', 'capitan']));
app.use('/api/jugadores', crud(Jugador, ['nombre', 'equipo', 'posicion', 'edad', 'usuario']));
app.use('/api/arbitros', crud(Arbitro, ['nombre', 'deporte', 'nivel', 'experiencia', 'usuario']));

// En producción (Render), el mismo servidor entrega la web de Angular ya compilada
const carpetaWeb = path.join(__dirname, '..', 'client', 'dist', 'client', 'browser');
app.use(express.static(carpetaWeb));
app.use((req, res) => res.sendFile(path.join(carpetaWeb, 'index.html')));

// Conectamos con Mongo y, si va bien, arrancamos el servidor
const puerto = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(puerto, () => console.log('Servidor en el puerto ' + puerto));
  })
  .catch((error) => console.error('Error al conectar con MongoDB:', error.message));