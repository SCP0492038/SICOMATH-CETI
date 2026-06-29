const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // <-- PASO CRÍTICO: Evita que la página intente recargarse en el navegador
  
  errorMessage.classList.add('hidden');
  
  const credentials = {
    username: usernameInput.value.trim(),
    password: passwordInput.value
  };

  // Invoca el puente que acabas de configurar en el preload
  const result = await window.electronAPI.login(credentials);

  // Muestra el resultado real que viene desde main.js / SQLite
  if (result.success) {
    alert(`¡Éxito! Bienvenido: ${result.nombre} (${result.role})`);
    // Aquí rediriges al panel principal en el futuro:
    // window.location.href = '../dashboard/index.html';
  } else {
    // Pinta el error en la caja roja (Usuario no encontrado, Contraseña incorrecta, etc.)
    errorMessage.textContent = result.message;
    errorMessage.classList.remove('hidden');
  }
});