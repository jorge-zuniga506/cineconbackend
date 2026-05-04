const express = require('express');
const router = express.Router();
const salaController = require('../controllers/salaController');

// GET /salas - Obtener todas las salas
router.get('/', salaController.getSalas);

// GET /salas/cine/:id_cine - Obtener salas por cine
router.get('/cine/:id_cine', salaController.getSalasPorCine);

// POST /salas - Crear una sala
router.post('/', salaController.crearSala);

module.exports = router;
