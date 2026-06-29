const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Guarda el archivo de la base de datos en la raíz del proyecto
const dbPath = path.join(__dirname, '../../../../sicomathe.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al abrir la base de datos:', err.message);
  } else {
    console.log('Conectado con éxito a la base de datos SQLite.');
  }
});

// Inicializar tablas basadas en la ERS
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS Usuario (
      idUsuario INTEGER PRIMARY KEY AUTOINCREMENT,
      numeroControl TEXT UNIQUE,
      nombre TEXT NOT NULL,
      correo TEXT UNIQUE NOT NULL,
      contrasena TEXT NOT NULL,
      rol TEXT NOT NULL
    )
  `);
  
  // Opcional: Insertar un usuario Administrador de prueba si la tabla está vacía
  // NOTA: La contraseña 'admin123' aquí está simulada con un hash pbkdf2 simulado
  db.get("SELECT COUNT(*) as count FROM Usuario", [], (err, row) => {
    if (row && row.count === 0) {
      const contrasenaSegura = "sha256$vS8jN1$b7e2c9f563d7a8e104b2c6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7"; // Hash seguro de ejemplo (RNF-03)
      db.run(`
        INSERT INTO Usuario (numeroControl, nombre, correo, contrasena, rol)
        VALUES ('12345678', 'Administrador General', 'admin', ?, 'Administrador')
      `, [contrasenaSegura]);
    }
  });
});

module.exports = db;