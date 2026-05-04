const db = require('../config/db');

// Crear tabla Cartelera
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS Cartelera (
      id_cartelera INT AUTO_INCREMENT PRIMARY KEY,
      id_cine INT NOT NULL,
      fecha_inicio DATE NOT NULL,
      fecha_fin DATE NOT NULL,
      FOREIGN KEY (id_cine) REFERENCES Cine(id_cine) ON UPDATE CASCADE ON DELETE CASCADE
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM Cartelera');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO Cartelera (id_cine, fecha_inicio, fecha_fin) VALUES
      (1, '2026-05-01', '2026-05-31'),
      (2, '2026-05-01', '2026-05-31'),
      (3, '2026-05-01', '2026-05-31')
    `);
  }
};

// CRUD
const getAllCarteleras = (callback) => {
  const sql = `
    SELECT ct.id_cartelera, ct.fecha_inicio, ct.fecha_fin, c.nombre AS cine
    FROM Cartelera ct
    JOIN Cine c ON ct.id_cine = c.id_cine
  `;
  db.query(sql, callback);
};

const createCartelera = (data, callback) => {
  db.query('INSERT INTO Cartelera (id_cine, fecha_inicio, fecha_fin) VALUES (?, ?, ?)',
    [data.id_cine, data.fecha_inicio, data.fecha_fin], callback);
};

module.exports = { createTable, insertData, getAllCarteleras, createCartelera };
