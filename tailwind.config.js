/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/renderer/views/login/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        institucional: {
          guinda: '#7A1C1C',       // Color de la barra lateral izquierda
          menta: '#EBF5F0',        // Fondo general del lado derecho
          azulOscuro: '#131131',   // Títulos e inputs
          guindaBoton: '#6E1624',  // Botón "Ingresar"
          guindaHover: '#53101B'
        }
      }
    },
  },
  plugins: [],
}