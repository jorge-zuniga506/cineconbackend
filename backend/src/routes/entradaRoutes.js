const express = require('express');
const router = express.Router();
const entradaController = require('../controllers/entradaController');

// GET /entradas - Obtener todas las entradas
router.get('/', entradaController.getEntradas);

// GET /entradas/disponibles - Obtener entradas disponibles
router.get('/disponibles', entradaController.getEntradasDisponibles);

// PUT /entradas/:id - Cambiar estado de una entrada
router.put('/:id', entradaController.cambiarEstado);

// POST /entradas - Crear una entrada
router.post('/', entradaController.crearEntrada);

module.exports = router;
