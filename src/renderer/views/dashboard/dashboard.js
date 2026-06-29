// src/renderer/views/dashboard/dashboard.js

const logoutBtn = document.getElementById('logoutBtn');

logoutBtn.addEventListener('click', async () => {
  // Invoca el canal de cierre de sesión en el proceso principal
  await window.electronAPI.logout();
});