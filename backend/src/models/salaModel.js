const db = require('../config/db');

// Crear tabla Sala
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS Sala (
      id_sala INT AUTO_INCREMENT PRIMARY KEY,
      id_cine INT NOT NULL,
      nombre VARCHAR(50) NOT NULL,
      capacidad INT NOT NULL,
      id_tipo_sala INT NOT NULL,
      FOREIGN KEY (id_cine) REFERENCES Cine(id_cine) ON UPDATE CASCADE ON DELETE CASCADE,
      FOREIGN KEY (id_tipo_sala) REFERENCES Tipo_Sala(id_tipo_sala) ON UPDATE CASCADE ON DELETE CASCADE
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM Sala');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO Sala (id_cine, nombre, capacidad, id_tipo_sala) VALUES
      (1, 'Sala 1', 120, 1),
      (1, 'Sala 2', 100, 2),
      (1, 'Sala VIP', 40, 4),
      (1, 'Sala IMAX', 200, 3),
      (2, 'Sala 1', 150, 1),
      (2, 'Sala 2', 130, 1),
      (2, 'Sala 3D', 90, 2),
      (3, 'Sala 1', 110, 1),
      (3, 'Sala VIP', 35, 4),
      (3, 'Sala IMAX', 180, 3)
    `);
  }
};

// CRUD
const getAllSalas = (callback) => {
  const sql = `
    SELECT s.id_sala, s.nombre AS sala, s.capacidad,
           ts.nombre AS tipo_sala, c.nombre AS cine
    FROM Sala s
    JOIN Tipo_Sala ts ON s.id_tipo_sala = ts.id_tipo_sala
    JOIN Cine c ON s.id_cine = c.id_cine
  `;
  db.query(sql, callback);
};

const getSalasByCine = (id_cine, callback) => {
  const sql = `
    SELECT s.id_sala, s.nombre AS sala, s.capacidad, ts.nombre AS tipo_sala
    FROM Sala s
    JOIN Tipo_Sala ts ON s.id_tipo_sala = ts.id_tipo_sala
    WHERE s.id_cine = ?
  `;
  db.query(sql, [id_cine], callback);
};

const createSala = (data, callback) => {
  db.query('INSERT INTO Sala (id_cine, nombre, capacidad, id_tipo_sala) VALUES (?, ?, ?, ?)',
    [data.id_cine, data.nombre, data.capacidad, data.id_tipo_sala], callback);
};

module.exports = { createTable, insertData, getAllSalas, getSalasByCine, createSala };
