const db = require('../config/db');

// Crear tabla Cine
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS Cine (
      id_cine INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(100) NOT NULL,
      direccion VARCHAR(200) NOT NULL,
      ciudad VARCHAR(100) NOT NULL,
      pais VARCHAR(100) NOT NULL,
      telefono VARCHAR(20) NOT NULL
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM Cine');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO Cine (nombre, direccion, ciudad, pais, telefono) VALUES
      ('CineLala Reforma', 'Paseo de la Reforma 222', 'Ciudad de México', 'México', '55-1234-5678'),
      ('CineLala Monterrey', 'Av. Constitución 1500', 'Monterrey', 'México', '81-9876-5432'),
      ('CineLala Guadalajara', 'Av. Vallarta 3000', 'Guadalajara', 'México', '33-5555-1234')
    `);
  }
};

// CRUD
const getAllCines = (callback) => {
  db.query('SELECT * FROM Cine', callback);
};

const getCineById = (id, callback) => {
  db.query('SELECT * FROM Cine WHERE id_cine = ?', [id], callback);
};

const createCine = (data, callback) => {
  const sql = 'INSERT INTO Cine (nombre, direccion, ciudad, pais, telefono) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [data.nombre, data.direccion, data.ciudad, data.pais, data.telefono], callback);
};

const getCinesConSalas = (callback) => {
  const sql = `
    SELECT c.nombre AS cine, s.nombre AS sala, ts.nombre AS tipo_sala
    FROM Cine c
    JOIN Sala s ON c.id_cine = s.id_cine
    JOIN Tipo_Sala ts ON s.id_tipo_sala = ts.id_tipo_sala
  `;
  db.query(sql, callback);
};

module.exports = { createTable, insertData, getAllCines, getCineById, createCine, getCinesConSalas };
