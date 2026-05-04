const express = require('express');
const router = express.Router();
const cineController = require('../controllers/cineController');

// GET /cines - Obtener todos los cines
router.get('/', cineController.getCines);

// GET /cines/salas - Obtener cines con sus salas
router.get('/salas', cineController.getCinesConSalas);

// POST /cines - Crear un cine
router.post('/', cineController.crearCine);

module.exports = router;
