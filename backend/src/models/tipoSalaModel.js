const db = require('../config/db');

// Crear tabla Tipo_Sala
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS Tipo_Sala (
      id_tipo_sala INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(50) NOT NULL,
      descripcion TEXT
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM Tipo_Sala');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO Tipo_Sala (nombre, descripcion) VALUES
      ('Tradicional', 'Sala estándar con proyección 2D y sonido estéreo'),
      ('3D', 'Sala equipada con tecnología de proyección 3D y gafas especiales'),
      ('IMAX', 'Pantalla gigante con sonido envolvente y resolución máxima'),
      ('VIP', 'Asientos reclinables de cuero, servicio a la butaca y menú gourmet')
    `);
  }
};

// CRUD
const getAllTiposSala = (callback) => {
  db.query('SELECT * FROM Tipo_Sala', callback);
};

module.exports = { createTable, insertData, getAllTiposSala };
