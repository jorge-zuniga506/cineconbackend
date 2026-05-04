const mysql = require('mysql2');
const dbConfig = require('./config');

// Conexión principal (la usan todos los models)
const connection = mysql.createConnection({
  host: dbConfig.host,
  user: dbConfig.user,
  password: dbConfig.password,
  database: dbConfig.database,
  multipleStatements: true
});

// Helper para ejecutar queries con promesas
function queryAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    connection.query(sql, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
}

// Conectar a MySQL y crear la base de datos si no existe
async function connectDB() {
  // Conexión temporal SIN database para poder crearla
  const tempConnection = mysql.createConnection({
    host: dbConfig.host,
    user: dbConfig.user,
    password: dbConfig.password
  });

  await new Promise((resolve, reject) => {
    tempConnection.connect((err) => {
      if (err) reject(err);
      else resolve();
    });
  });
  console.log('✔ Conectado a MySQL');

  // Crear base de datos si no existe
  await new Promise((resolve, reject) => {
    tempConnection.query('CREATE DATABASE IF NOT EXISTS cinelala', (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
  console.log('✔ Base de datos lista');

  // Cerrar conexión temporal
  tempConnection.end();

  // Conectar la conexión principal (con database: cinelala)
  await new Promise((resolve, reject) => {
    connection.connect((err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

// Exportar conexión como default + funciones extra
connection.queryAsync = queryAsync;
connection.connectDB = connectDB;

module.exports = connection;
