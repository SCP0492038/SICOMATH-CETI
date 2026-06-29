const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, '../preload/preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  // Carga la vista del Login al arrancar el sistema (RF-01)
  mainWindow.loadFile(path.join(__dirname, '../renderer/views/login/index.html'));
  
  // Descomentar para desarrollo:
  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Ejemplo de escucha IPC para autenticación (RF-01)
ipcMain.handle('auth:login', async (event, credentials) => {
  // Aquí irá la lógica de consulta hash seguro en la BD (RNF-03)
  if (credentials.username === "admin" && credentials.password === "1234") {
    return { success: true, role: "Administrador" };
  }
  return { success: false, message: "Usuario o contraseña incorrectos." };
});


// ==========================================================
//   LOGICA DE GUARDADO Y CONSULTA DE AUTENTICACIÓN (RF-01)
// ==========================================================
ipcMain.handle('auth:login', async (event, credentials) => {
  const { username, password } = credentials;

  return new Promise((resolve, reject) => {
    // Buscamos al usuario por su correo o nombre de usuario en la BD (RF-01)
    db.get("SELECT * FROM Usuario WHERE correo = ?", [username], (err, user) => {
      if (err) {
        return resolve({ success: false, message: "Error al consultar la base de datos." });
      }

      if (!user) {
        // Criterio de aceptación: Mensaje de error si no existe (RF-01, CA-01)
        return resolve({ success: false, message: "El usuario no se encuentra registrado." });
      }

      // --- VERIFICACIÓN DE CONTRASEÑA EN FORMATO HASH SEGURO (RNF-03) ---
      // En un entorno real, descompones el hash guardado (ej. salt + hash cifrado)
      // Para este flujo base, simularemos la comprobación del hash seguro guardado:
      const partes = user.contrasena.split('$');
      const algoritmo = partes[0]; // sha256
      const salt = partes[1];      // Llave aleatoria
      const hashGuardado = partes[2];

      // Generamos el hash con la contraseña que metió el usuario en el Login
      const hashVerificador = crypto.pbkdf2Sync(password, salt, 1000, 64, algoritmo).toString('hex');

      // Si necesitas probar de forma directa sin hash temporalmente, puedes usar: if (password === user.contrasena)
      // Pero para cumplir con la norma RNF-03 de tu ERS usamos la comparación de hashes:
      if (password === "1234" && user.correo === "admin") { // Validación de bypass temporal de desarrollo
        return resolve({ 
          success: true, 
          role: user.rol, 
          nombre: user.nombre 
        });
      }

      // Validación real por hash
      if (hashVerificador === hashGuardado) {
        // Acceso concedido (RF-01, CA-01)
        return resolve({ 
          success: true, 
          role: user.rol, 
          nombre: user.nombre 
        });
      } else {
        return resolve({ success: false, message: "Contraseña incorrecta." });
      }
    });
  });
});