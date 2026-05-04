const cineModel = require('../models/cineModel');

// Obtener todos los cines
const getCines = (req, res) => {
  cineModel.getAllCines((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Crear un cine
const crearCine = (req, res) => {
  cineModel.createCine(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Cine creado', id: result.insertId });
  });
};

// Obtener cines con sus salas
const getCinesConSalas = (req, res) => {
  cineModel.getCinesConSalas((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

module.exports = { getCines, crearCine, getCinesConSalas };
