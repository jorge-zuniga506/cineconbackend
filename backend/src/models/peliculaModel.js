const db = require('../config/db');

// Crear tabla Película
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS \`Película\` (
      id_pelicula INT AUTO_INCREMENT PRIMARY KEY,
      \`título\` VARCHAR(150) NOT NULL,
      \`duración\` INT NOT NULL,
      genero VARCHAR(50) NOT NULL,
      clasificacion_edad VARCHAR(20) NOT NULL,
      descripcion TEXT,
      fecha_estreno DATE NOT NULL
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM `Película`');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO \`Película\` (\`título\`, \`duración\`, genero, clasificacion_edad, descripcion, fecha_estreno) VALUES
      ('Aventura en el Cosmos', 135, 'Ciencia Ficción', 'B', 'Un grupo de astronautas explora un planeta desconocido.', '2026-05-01'),
      ('El Misterio del Faro', 110, 'Suspenso', 'B15', 'Un detective investiga desapariciones misteriosas.', '2026-05-08'),
      ('Risas en Familia', 95, 'Comedia', 'AA', 'Una familia disfuncional con resultados hilarantes.', '2026-04-25'),
      ('Terror Nocturno', 100, 'Terror', 'C', 'Un grupo de jóvenes en un hospital psiquiátrico abandonado.', '2026-05-15'),
      ('El Último Samurái Moderno', 140, 'Acción', 'B', 'Un maestro de artes marciales protege su aldea.', '2026-05-20'),
      ('Amor en París', 105, 'Romance', 'A', 'Dos extraños se encuentran en París.', '2026-04-14')
    `);
  }
};

// CRUD
const getAllPeliculas = (callback) => {
  db.query('SELECT * FROM `Película`', callback);
};

const getPeliculaById = (id, callback) => {
  db.query('SELECT * FROM `Película` WHERE id_pelicula = ?', [id], callback);
};

const createPelicula = (data, callback) => {
  const sql = `INSERT INTO \`Película\` (\`título\`, \`duración\`, genero, clasificacion_edad, descripcion, fecha_estreno)
               VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(sql, [data.título, data.duración, data.genero, data.clasificacion_edad, data.descripcion, data.fecha_estreno], callback);
};

module.exports = { createTable, insertData, getAllPeliculas, getPeliculaById, createPelicula };
