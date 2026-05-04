const funcionModel = require('../models/funcionModel');

// Obtener todas las funciones
const getFunciones = (req, res) => {
  funcionModel.getAllFunciones((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Obtener función por ID
const getFuncion = (req, res) => {
  const { id } = req.params;
  funcionModel.getFuncionById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Función no encontrada' });
    res.json(results[0]);
  });
};

// Crear una nueva función (usa stored procedure)
const crearFuncion = (req, res) => {
  funcionModel.createFuncion(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Función creada exitosamente' });
  });
};

module.exports = { getFunciones, getFuncion, crearFuncion };
