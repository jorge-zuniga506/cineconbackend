const salaModel = require('../models/salaModel');

// Obtener todas las salas
const getSalas = (req, res) => {
  salaModel.getAllSalas((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Obtener salas de un cine específico
const getSalasPorCine = (req, res) => {
  const { id_cine } = req.params;
  salaModel.getSalasByCine(id_cine, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Crear una sala
const crearSala = (req, res) => {
  salaModel.createSala(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Sala creada', id: result.insertId });
  });
};

module.exports = { getSalas, getSalasPorCine, crearSala };
