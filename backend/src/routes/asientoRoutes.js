const express = require('express');
const router = express.Router();
const asientoController = require('../controllers/asientoController');

// GET /asientos - Obtener todos los asientos
router.get('/', asientoController.getAsientos);

// GET /asientos/sala/:id_sala - Obtener asientos por sala
router.get('/sala/:id_sala', asientoController.getAsientosPorSala);

module.exports = router;
