const peliculaModel = require('../models/peliculaModel');

// Obtener todas las películas
const getPeliculas = (req, res) => {
  peliculaModel.getAllPeliculas((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Obtener una película por ID
const getPelicula = (req, res) => {
  const { id } = req.params;
  peliculaModel.getPeliculaById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Película no encontrada' });
    res.json(results[0]);
  });
};

// Crear una película
const crearPelicula = (req, res) => {
  peliculaModel.createPelicula(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Película creada', id: result.insertId });
  });
};

module.exports = { getPeliculas, getPelicula, crearPelicula };
