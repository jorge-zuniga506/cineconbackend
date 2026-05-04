const db = require('../config/db');

// Crear tabla Entrada
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS Entrada (
      id_entrada INT AUTO_INCREMENT PRIMARY KEY,
      id_funcion INT NOT NULL,
      id_asiento INT NOT NULL,
      estado VARCHAR(20) NOT NULL DEFAULT 'Disponible',
      \`precio final\` DECIMAL(10,2) NOT NULL,
      FOREIGN KEY (id_funcion) REFERENCES \`Función\`(id_funcion) ON UPDATE CASCADE ON DELETE CASCADE,
      FOREIGN KEY (id_asiento) REFERENCES Asiento(id_asiento) ON UPDATE CASCADE ON DELETE CASCADE
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM Entrada');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO Entrada (id_funcion, id_asiento, estado, \`precio final\`) VALUES
      (1,26,'Vendida',180.00),(1,27,'Vendida',180.00),(1,28,'Reservada',180.00),
      (1,29,'Disponible',180.00),(1,30,'Disponible',180.00),
      (2,1,'Vendida',85.00),(2,2,'Disponible',85.00),(2,3,'Disponible',85.00),
      (4,4,'Vendida',75.00),(4,5,'Reservada',75.00),
      (5,16,'Vendida',250.00),(5,17,'Vendida',250.00),(5,18,'Disponible',250.00),
      (6,36,'Disponible',90.00),(6,37,'Disponible',90.00)
    `);
  }
};

// Crear stored procedure
const createProcedure = async () => {
  await db.queryAsync('DROP PROCEDURE IF EXISTS sp_cambiar_estado_entrada');
  await db.queryAsync(`
    CREATE PROCEDURE sp_cambiar_estado_entrada (
      IN p_id_entrada INT, IN p_nuevo_estado VARCHAR(20)
    )
    BEGIN
      UPDATE Entrada SET estado = p_nuevo_estado WHERE id_entrada = p_id_entrada;
    END
  `);
};

// Crear trigger
const createTriggers = async () => {
  await db.queryAsync('DROP TRIGGER IF EXISTS trg_control_estado_entrada');
  await db.queryAsync(`
    CREATE TRIGGER trg_control_estado_entrada BEFORE UPDATE ON Entrada FOR EACH ROW
    BEGIN
      IF OLD.estado = 'Vendida' AND NEW.estado = 'Disponible' THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error: Una entrada vendida no puede volver a Disponible.';
      END IF;
    END
  `);
};

// Crear vista
const createView = async () => {
  await db.queryAsync('DROP VIEW IF EXISTS vista_entradas_disponibles');
  await db.queryAsync(`
    CREATE VIEW vista_entradas_disponibles AS
    SELECT e.id_entrada, p.\`título\` AS pelicula, f.fecha, f.hora_inicio,
      s.nombre AS sala, c.nombre AS cine, a.fila, a.numero AS asiento, e.\`precio final\`
    FROM Entrada e
    JOIN \`Función\` f ON e.id_funcion = f.id_funcion
    JOIN \`Película\` p ON f.\`id_película\` = p.id_pelicula
    JOIN Sala s ON f.id_sala = s.id_sala
    JOIN Cine c ON s.id_cine = c.id_cine
    JOIN Asiento a ON e.id_asiento = a.id_asiento
    WHERE e.estado = 'Disponible'
  `);
};

// CRUD
const getAllEntradas = (callback) => {
  const sql = `
    SELECT e.id_entrada, e.estado, e.\`precio final\`,
           p.\`título\` AS pelicula, f.fecha, f.hora_inicio,
           a.fila, a.numero AS asiento, s.nombre AS sala
    FROM Entrada e
    JOIN \`Función\` f ON e.id_funcion = f.id_funcion
    JOIN \`Película\` p ON f.\`id_película\` = p.id_pelicula
    JOIN Asiento a ON e.id_asiento = a.id_asiento
    JOIN Sala s ON f.id_sala = s.id_sala
  `;
  db.query(sql, callback);
};

const getEntradasDisponibles = (callback) => {
  db.query('SELECT * FROM vista_entradas_disponibles', callback);
};

const cambiarEstadoEntrada = (id, nuevoEstado, callback) => {
  db.query('CALL sp_cambiar_estado_entrada(?, ?)', [id, nuevoEstado], callback);
};

const createEntrada = (data, callback) => {
  db.query('INSERT INTO Entrada (id_funcion, id_asiento, estado, `precio final`) VALUES (?, ?, ?, ?)',
    [data.id_funcion, data.id_asiento, data.estado, data.precio_final], callback);
};

module.exports = { createTable, insertData, createProcedure, createTriggers, createView, getAllEntradas, getEntradasDisponibles, cambiarEstadoEntrada, createEntrada };
