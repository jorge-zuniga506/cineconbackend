const db = require('../config/db');

// Crear tabla Función
const createTable = async () => {
  await db.queryAsync(`
    CREATE TABLE IF NOT EXISTS \`Función\` (
      id_funcion INT AUTO_INCREMENT PRIMARY KEY,
      \`id_película\` INT NOT NULL,
      id_sala INT NOT NULL,
      id_cartelera INT NOT NULL,
      fecha DATE NOT NULL,
      hora_inicio TIME NOT NULL,
      hora_fin TIME NOT NULL,
      precio DECIMAL(10,2) NOT NULL,
      FOREIGN KEY (\`id_película\`) REFERENCES \`Película\`(id_pelicula) ON UPDATE CASCADE ON DELETE CASCADE,
      FOREIGN KEY (id_sala) REFERENCES Sala(id_sala) ON UPDATE CASCADE ON DELETE CASCADE,
      FOREIGN KEY (id_cartelera) REFERENCES Cartelera(id_cartelera) ON UPDATE CASCADE ON DELETE CASCADE
    ) ENGINE=InnoDB
  `);
};

// Insertar datos iniciales
const insertData = async () => {
  const [rows] = await db.queryAsync('SELECT COUNT(*) AS total FROM `Función`');
  if (rows.total === 0) {
    await db.queryAsync(`
      INSERT INTO \`Función\` (\`id_película\`, id_sala, id_cartelera, fecha, hora_inicio, hora_fin, precio) VALUES
      (1, 4, 1, '2026-05-10', '15:00:00', '17:15:00', 180.00),
      (1, 1, 1, '2026-05-10', '18:00:00', '20:15:00', 85.00),
      (2, 2, 1, '2026-05-10', '16:30:00', '18:20:00', 120.00),
      (3, 1, 1, '2026-05-11', '12:00:00', '13:35:00', 75.00),
      (4, 3, 1, '2026-05-11', '21:00:00', '22:40:00', 250.00),
      (5, 5, 2, '2026-05-12', '17:00:00', '19:20:00', 90.00),
      (6, 7, 2, '2026-05-12', '15:00:00', '16:45:00', 130.00),
      (1, 10, 3, '2026-05-13', '19:00:00', '21:15:00', 170.00),
      (3, 8, 3, '2026-05-13', '14:00:00', '15:35:00', 80.00),
      (4, 9, 3, '2026-05-14', '22:00:00', '23:40:00', 280.00)
    `);
  }
};

// Crear stored procedure
const createProcedure = async () => {
  await db.queryAsync('DROP PROCEDURE IF EXISTS sp_insertar_funcion');
  await db.queryAsync(`
    CREATE PROCEDURE sp_insertar_funcion (
      IN p_id_pelicula INT, IN p_id_sala INT, IN p_id_cartelera INT,
      IN p_fecha DATE, IN p_hora_inicio TIME, IN p_hora_fin TIME, IN p_precio DECIMAL(10,2)
    )
    BEGIN
      INSERT INTO \`Función\` (\`id_película\`, id_sala, id_cartelera, fecha, hora_inicio, hora_fin, precio)
      VALUES (p_id_pelicula, p_id_sala, p_id_cartelera, p_fecha, p_hora_inicio, p_hora_fin, p_precio);
    END
  `);
};

// Crear triggers
const createTriggers = async () => {
  await db.queryAsync('DROP TRIGGER IF EXISTS trg_precio_funcion_insert');
  await db.queryAsync(`
    CREATE TRIGGER trg_precio_funcion_insert BEFORE INSERT ON \`Función\` FOR EACH ROW
    BEGIN
      IF NEW.precio < 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error: El precio no puede ser negativo.';
      END IF;
    END
  `);
  await db.queryAsync('DROP TRIGGER IF EXISTS trg_precio_funcion_update');
  await db.queryAsync(`
    CREATE TRIGGER trg_precio_funcion_update BEFORE UPDATE ON \`Función\` FOR EACH ROW
    BEGIN
      IF NEW.precio < 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error: El precio no puede ser negativo.';
      END IF;
    END
  `);
};

// Crear vista
const createView = async () => {
  await db.queryAsync('DROP VIEW IF EXISTS vista_funciones_pelicula');
  await db.queryAsync(`
    CREATE VIEW vista_funciones_pelicula AS
    SELECT f.id_funcion, p.\`título\` AS pelicula, p.genero, p.clasificacion_edad,
      f.fecha, f.hora_inicio, f.hora_fin, f.precio,
      s.nombre AS sala, ts.nombre AS tipo_sala, c.nombre AS cine
    FROM \`Función\` f
    JOIN \`Película\` p ON f.\`id_película\` = p.id_pelicula
    JOIN Sala s ON f.id_sala = s.id_sala
    JOIN Tipo_Sala ts ON s.id_tipo_sala = ts.id_tipo_sala
    JOIN Cine c ON s.id_cine = c.id_cine
  `);
};

// CRUD
const getAllFunciones = (callback) => {
  const sql = `
    SELECT f.id_funcion, p.\`título\` AS pelicula, f.fecha, f.hora_inicio, f.hora_fin,
           f.precio, s.nombre AS sala, c.nombre AS cine
    FROM \`Función\` f
    JOIN \`Película\` p ON f.\`id_película\` = p.id_pelicula
    JOIN Sala s ON f.id_sala = s.id_sala
    JOIN Cine c ON s.id_cine = c.id_cine
  `;
  db.query(sql, callback);
};

const getFuncionById = (id, callback) => {
  const sql = `
    SELECT f.*, p.\`título\` AS pelicula, s.nombre AS sala
    FROM \`Función\` f
    JOIN \`Película\` p ON f.\`id_película\` = p.id_pelicula
    JOIN Sala s ON f.id_sala = s.id_sala
    WHERE f.id_funcion = ?
  `;
  db.query(sql, [id], callback);
};

const createFuncion = (data, callback) => {
  db.query('CALL sp_insertar_funcion(?, ?, ?, ?, ?, ?, ?)', [
    data.id_película, data.id_sala, data.id_cartelera,
    data.fecha, data.hora_inicio, data.hora_fin, data.precio
  ], callback);
};

module.exports = { createTable, insertData, createProcedure, createTriggers, createView, getAllFunciones, getFuncionById, createFuncion };
