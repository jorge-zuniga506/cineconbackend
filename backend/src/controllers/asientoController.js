const asientoModel = require('../models/asientoModel');

// Obtener todos los asientos
const getAsientos = (req, res) => {
  asientoModel.getAllAsientos((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Obtener asientos por sala
const getAsientosPorSala = (req, res) => {
  const { id_sala } = req.params;
  asientoModel.getAsientosBySala(id_sala, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

module.exports = { getAsientos, getAsientosPorSala };
