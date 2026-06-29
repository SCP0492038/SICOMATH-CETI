# Sistema de Control de Materiales (CETI / CEDGE) 🏫
### SICOMATH-CETI

**Materia:** Tecnologías Web  
**Profesor:** M.T.I.E. Irving Ulises Hernández Miguel  
**Ciclo:** 2025-2026  

---

# SICOMATH-CETI 🏫 - Sistema de Control de Materiales y Préstamos de Aulas

SICOMATH-CETI es una aplicación de escritorio robusta desarrollada para optimizar la gestión, reserva y control de inventario de las aulas comunes, laboratorios de cómputo y materiales educativos del plantel. La plataforma ofrece una interfaz gráfica de alta fidelidad, interactiva y responsiva que permite visualizar el mapa del mobiliario en tiempo real para agilizar los flujos de solicitudes de alumnos y docentes.

---

## 🏗️ Arquitectura del Sistema

El proyecto está construido bajo la arquitectura nativa de **Electron.js**, separando estrictamente las responsabilidades mediante el uso de dos procesos principales:

### 1. Proceso Principal (`Main Process`)
* **Responsabilidad:** Controla el ciclo de vida de la aplicación, la creación de ventanas nativas del sistema operativo (`BrowserWindow`) y la comunicación directa con los recursos de bajo nivel de la máquina.
* **Persistencia:** Gestiona las conexiones lógicas a la base de datos local y la ejecución de consultas seguras.

### 2. Capa de Aislamiento (`Preload Script`)
* **Responsabilidad:** Funciona como un puente seguro (`ContextBridge`) entre el sistema operativo y la interfaz gráfica. Expone de manera selectiva las funciones de Node.js a través de canales IPC (`ipcRenderer.invoke`), blindando la aplicación contra vulnerabilidades y ataques de inyección de código.

### 3. Proceso de Renderizado (`Renderer Process`)
* **Responsabilidad:** Encargado de la experiencia de usuario (UI/UX). Las vistas están estructuradas de forma modular en subcarpetas dedicadas:
  * `login/`: Autenticación segura de usuarios.
  * `dashboard/`: Panel de control principal y enrutamiento modular.
  * `prestamos/`: Interfaz interactiva de selección de espacios y mapas vectoriales de asignación de asientos.

---

## 🛠️ Tecnologías y Versiones Utilizadas

* **Framework Base:** Electron.js (v30.x o superior)
* **Entorno de Ejecución:** Node.js (v20.x o superior)
* **Estilos y Layout:** Tailwind CSS (v3.x via CDN de configuración extendida)
* **Base de Datos:** SQLite3 (Persistencia de datos local ligera)
* **Intérprete de Comandos de Desarrollo:** Fish Shell / Bash en entorno Linux Mint

---

## 📦 Estructura del Directorio de Vistas

El diseño del Frontend está modularizado dentro del renderizador para mantener la escalabilidad:

```text
src/
└── renderer/
    └── views/
        ├── dashboard/
        │   ├── index.html       # Panel de control de administración
        │   └── dashboard.js     # Manejo de sesión y navegación global
        └── prestamos/
            ├── index.html       # Vista de selección y lienzo dinámico de mapas
            └── prestamos.js     # Lógica matemática de posicionamiento simétrico (5x4)
