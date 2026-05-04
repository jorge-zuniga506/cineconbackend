const express = require('express');
const router = express.Router();
const peliculaController = require('../controllers/peliculaController');

// GET /peliculas - Obtener todas las películas
router.get('/', peliculaController.getPeliculas);

// GET /peliculas/:id - Obtener una película por ID
router.get('/:id', peliculaController.getPelicula);

// POST /peliculas - Crear una película
router.post('/', peliculaController.crearPelicula);

module.exports = router;
