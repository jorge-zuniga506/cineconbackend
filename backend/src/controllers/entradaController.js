const entradaModel = require('../models/entradaModel');

// Obtener todas las entradas
const getEntradas = (req, res) => {
  entradaModel.getAllEntradas((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Obtener entradas disponibles
const getEntradasDisponibles = (req, res) => {
  entradaModel.getEntradasDisponibles((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Cambiar estado de una entrada (usa stored procedure)
const cambiarEstado = (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;
  entradaModel.cambiarEstadoEntrada(id, estado, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Estado de la entrada actualizado', id_entrada: id, nuevo_estado: estado });
  });
};

// Crear una entrada
const crearEntrada = (req, res) => {
  entradaModel.createEntrada(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Entrada creada', id: result.insertId });
  });
};

module.exports = { getEntradas, getEntradasDisponibles, cambiarEstado, crearEntrada };
