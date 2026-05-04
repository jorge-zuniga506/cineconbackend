const express = require('express');
const cors = require('cors');

// Importar rutas
const cineRoutes = require('./routes/cineRoutes');
const salaRoutes = require('./routes/salaRoutes');
const peliculaRoutes = require('./routes/peliculaRoutes');
const funcionRoutes = require('./routes/funcionRoutes');
const asientoRoutes = require('./routes/asientoRoutes');
const entradaRoutes = require('./routes/entradaRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/cines', cineRoutes);
app.use('/salas', salaRoutes);
app.use('/peliculas', peliculaRoutes);
app.use('/funciones', funcionRoutes);
app.use('/asientos', asientoRoutes);
app.use('/entradas', entradaRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ message: 'API CineLala funcionando correctamente' });
});

module.exports = app;
