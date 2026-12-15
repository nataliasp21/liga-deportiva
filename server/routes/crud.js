const express = require('express');

module.exports = (Modelo, campos) => {
  const router = express.Router();

  //GET /: lista todo; con ?usuario=x solo lo de ese usuario
  router.get('/', async (req, res) => {
    const filtro = req.query.usuario ? { usuario: req.query.usuario } : {};
    res.json(await Modelo.find(filtro));
  });

  //POST /: crea un documento con los campos permitidos
  router.post('/', async (req, res) => {
    try {
      const datos = {};
      campos.forEach(c => datos[c] = req.body[c]);
      res.status(201).json(await Modelo.create(datos));
    } catch (e) { res.status(400).json({ mensaje: 'Datos no válidos' }); }
  });

  // DELETE /:id: borra un documento
  router.delete('/:id', async (req, res) => {
    try { await Modelo.findByIdAndDelete(req.params.id); res.json({ mensaje: 'Eliminado' }); }
    catch (e) { res.status(400).json({ mensaje: 'Id no válido' }); }
  });

  return router;
};