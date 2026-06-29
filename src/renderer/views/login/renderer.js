const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorMessage.classList.add('hidden');
  
  const credentials = {
    username: usernameInput.value.trim(),
    password: passwordInput.value
  };

  try {
    const result = await window.electronAPI.login(credentials);

    if (result.success) {
      // 1. Quitamos la alerta para que la transición sea inmediata y fluida
      // 2. Corregimos la ruta relativa para entrar directo a la carpeta vecina
      window.location.href = '../dashboard/index.html';
    } else {
      errorMessage.textContent = result.message;
      errorMessage.classList.remove('hidden');
    }
  } catch (error) {
    console.error("Error en la redirección:", error);
  }
});