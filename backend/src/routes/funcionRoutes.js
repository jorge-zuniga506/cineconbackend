const express = require('express');
const router = express.Router();
const funcionController = require('../controllers/funcionController');

// GET /funciones - Obtener todas las funciones
router.get('/', funcionController.getFunciones);

// GET /funciones/:id - Obtener función por ID
router.get('/:id', funcionController.getFuncion);

// POST /funciones - Crear una nueva función
router.post('/', funcionController.crearFuncion);

module.exports = router;
