const db = require('../config/db');

// Crear tabla Asiento
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS Asiento (
      id_asiento INT AUTO_INCREMENT PRIMARY KEY,
      id_sala INT NOT NULL,
      fila VARCHAR(5) NOT NULL,
      numero INT NOT NULL,
      tipo VARCHAR(30) DEFAULT 'Estándar',
      FOREIGN KEY (id_sala) REFERENCES Sala(id_sala) ON UPDATE CASCADE ON DELETE CASCADE
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM Asiento');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO Asiento (id_sala, fila, numero, tipo) VALUES
      (1,'A',1,'Estándar'),(1,'A',2,'Estándar'),(1,'A',3,'Estándar'),(1,'A',4,'Estándar'),(1,'A',5,'Estándar'),
      (1,'B',1,'Estándar'),(1,'B',2,'Estándar'),(1,'B',3,'Estándar'),(1,'B',4,'Estándar'),(1,'B',5,'Estándar'),
      (1,'C',1,'Preferente'),(1,'C',2,'Preferente'),(1,'C',3,'Preferente'),(1,'C',4,'Preferente'),(1,'C',5,'Preferente'),
      (3,'A',1,'VIP Reclinable'),(3,'A',2,'VIP Reclinable'),(3,'A',3,'VIP Reclinable'),(3,'A',4,'VIP Reclinable'),(3,'A',5,'VIP Reclinable'),
      (3,'B',1,'VIP Reclinable'),(3,'B',2,'VIP Reclinable'),(3,'B',3,'VIP Reclinable'),(3,'B',4,'VIP Reclinable'),(3,'B',5,'VIP Reclinable'),
      (4,'A',1,'IMAX'),(4,'A',2,'IMAX'),(4,'A',3,'IMAX'),(4,'A',4,'IMAX'),(4,'A',5,'IMAX'),
      (4,'B',1,'IMAX'),(4,'B',2,'IMAX'),(4,'B',3,'IMAX'),(4,'B',4,'IMAX'),(4,'B',5,'IMAX'),
      (5,'A',1,'Estándar'),(5,'A',2,'Estándar'),(5,'A',3,'Estándar'),(5,'A',4,'Estándar'),(5,'A',5,'Estándar'),
      (5,'B',1,'Estándar'),(5,'B',2,'Estándar'),(5,'B',3,'Estándar'),(5,'B',4,'Estándar'),(5,'B',5,'Estándar')
    `);
  }
};

// CRUD
const getAsientosBySala = (id_sala, callback) => {
  const sql = `
    SELECT a.id_asiento, a.fila, a.numero, a.tipo, s.nombre AS sala
    FROM Asiento a JOIN Sala s ON a.id_sala = s.id_sala
    WHERE a.id_sala = ? ORDER BY a.fila, a.numero
  `;
  db.query(sql, [id_sala], callback);
};

const getAllAsientos = (callback) => {
  const sql = `
    SELECT a.id_asiento, a.fila, a.numero, a.tipo, s.nombre AS sala
    FROM Asiento a JOIN Sala s ON a.id_sala = s.id_sala
    ORDER BY s.nombre, a.fila, a.numero
  `;
  db.query(sql, callback);
};

const createAsiento = (data, callback) => {
  db.query('INSERT INTO Asiento (id_sala, fila, numero, tipo) VALUES (?, ?, ?, ?)',
    [data.id_sala, data.fila, data.numero, data.tipo], callback);
};

module.exports = { createTable, insertData, getAsientosBySala, getAllAsientos, createAsiento };
