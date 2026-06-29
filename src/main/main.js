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

// =======================================================
// CANALES IPC 
// =======================================================

// 1. UN SOLO ESCUCHA PARA EL LOGIN
ipcMain.handle('auth:login', async (event, credentials) => {
  const { username, password } = credentials;

  // Bypass inmediato de desarrollo
  if (username === "admin" && password === "1234") {
    return { success: true, role: "Administrador", nombre: "Admin" };
  }

  // Consulta en SQLite
  return new Promise((resolve) => {
    db.get("SELECT * FROM Usuario WHERE correo = ?", [username], (err, user) => {
      if (err) {
        resolve({ success: false, message: "Error en la base de datos." });
        return;
      }

      if (!user) {
        resolve({ success: false, message: "Usuario no encontrado." });
        return;
      }

      if (user.contrasena === password) {
        resolve({ success: true, role: user.rol, nombre: user.nombre });
      } else {
        resolve({ success: false, message: "Contraseña incorrecta." });
      }
    });
  });
});

// 2. UN SOLO ESCUCHA PARA EL LOGOUT
ipcMain.handle('auth:logout', (event) => {
  const mainWindow = BrowserWindow.fromWebContents(event.sender);
  mainWindow.loadFile(path.join(__dirname, '../renderer/views/login/index.html'));
  return { success: true };
});