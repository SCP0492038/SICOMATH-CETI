const btnModuloPrestamos = document.getElementById('btnModuloPrestamos');
const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    await window.electronAPI.logout();
  });
}

if (btnModuloPrestamos) {
  btnModuloPrestamos.addEventListener('click', () => {
    // Intentamos cargar la ruta quitando un punto para ver si Chromium lo toma como relativo directo
    window.location.href = '../prestamos/index.html';
  });
}