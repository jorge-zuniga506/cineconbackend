const app = require('./app');
const db = require('./config/db');

// Importar models (cada uno crea su tabla)
const cineModel = require('./models/cineModel');
const tipoSalaModel = require('./models/tipoSalaModel');
const salaModel = require('./models/salaModel');
const peliculaModel = require('./models/peliculaModel');
const carteleraModel = require('./models/carteleraModel');
const funcionModel = require('./models/funcionModel');
const asientoModel = require('./models/asientoModel');
const entradaModel = require('./models/entradaModel');

const PORT = 3000;

async function startServer() {
  try {
    // 1. Conectar a MySQL y crear base de datos
    await db.connectDB();

    // 2. Crear tablas desde los models (en orden por dependencias)
    await cineModel.createTable();
    await tipoSalaModel.createTable();
    await salaModel.createTable();
    await peliculaModel.createTable();
    await carteleraModel.createTable();
    await funcionModel.createTable();
    await asientoModel.createTable();
    await entradaModel.createTable();
    console.log('✔ Tablas creadas/verificadas');

    // 3. Insertar datos desde los models
    await cineModel.insertData();
    await tipoSalaModel.insertData();
    await salaModel.insertData();
    await peliculaModel.insertData();
    await carteleraModel.insertData();
    await funcionModel.insertData();
    await asientoModel.insertData();
    await entradaModel.insertData();
    console.log('✔ Datos insertados');

    // 4. Crear vistas desde los models
    await funcionModel.createView();
    await entradaModel.createView();
    console.log('✔ Vistas creadas');

    // 5. Crear stored procedures desde los models
    await funcionModel.createProcedure();
    await entradaModel.createProcedure();
    console.log('✔ Procedimientos creados');

    // 6. Crear triggers desde los models
    await funcionModel.createTriggers();
    await entradaModel.createTriggers();
    console.log('✔ Triggers creados');

    // 7. Iniciar servidor SOLO si todo está bien
    app.listen(PORT, () => {
      console.log(`🚀 Servidor CineLala corriendo en http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('❌ Error al iniciar el sistema:', error.message);
    process.exit(1);
  }
}

startServer();
