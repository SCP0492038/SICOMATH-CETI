
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. CAPTURA DE CONTENEDORES Y VISTAS
  const vistaSeleccion = document.getElementById('vistaSeleccion');
  const vistaMapa = document.getElementById('vistaMapa');

  // 2. CAPTURA DE BOTONES PRINCIPALES (TARJETAS)
  const btnSeleccionarAula = document.getElementById('btnSeleccionarAula');
  const btnSeleccionarComputo = document.getElementById('btnSeleccionarComputo');
  const btnRegresar = document.getElementById('btnRegresar');

  // 3. ELEMENTOS INTERNOS DEL MAPA DINÁMICO
  const imagenMapaCompleto = document.getElementById('imagenMapaCompleto');
  const badgeTipo = document.getElementById('badgeTipo');
  const tituloEspacio = document.getElementById('tituloEspacio');
  const selectorSubAula = document.getElementById('selectorSubAula');
  const contenedorDots = document.getElementById('contenedorDots');

  // 4. ACCIONES DEL PANEL DE CONTROL
  const inputAsientoId = document.getElementById('inputAsientoId');
  const btnSolicitudAulaCompleta = document.getElementById('btnSolicitudAulaCompleta');
  const btnLiberarAulaCompleta = document.getElementById('btnLiberarAulaCompleta');

  let tipoActual = 'aula'; 
  let estadosAsientos = Array(20).fill(false); // false = Verde, true = Rojo

  // =======================================================
  // EVENTO: CLIC EN LA TARJETA DE AULA NORMAL
  // =======================================================
  if (btnSeleccionarAula) {
    btnSeleccionarAula.addEventListener('click', () => {
      tipoActual = 'aula';
      badgeTipo.textContent = 'AULAS GENERALES';
      tituloEspacio.textContent = 'Salón de Clase';
      imagenMapaCompleto.src = '../../assets/asientosNormales.png';
      
      // Inyectamos las opciones de salones normales
      selectorSubAula.innerHTML = `
        <option value="salon1">Salón de Clase 1</option>
        <option value="salon2">Salón de Clase 2</option>
      `;
      
      cambiarVista(true);
    });
  }

  // =======================================================
  // EVENTO: CLIC EN LA TARJETA DE SAlA DE CÓMPUTO
  // =======================================================
  if (btnSeleccionarComputo) {
    btnSeleccionarComputo.addEventListener('click', () => {
      tipoActual = 'computo';
      badgeTipo.textContent = 'SALA DE CÓMPUTO';
      tituloEspacio.textContent = 'Aula de Cómputo';
      imagenMapaCompleto.src = '../../assets/asientos.png';
      
      // Inyectamos las opciones de cómputo
      selectorSubAula.innerHTML = `
        <option value="computo1">Aula de Cómputo 1</option>
        <option value="computo2">Aula de Cómputo 2</option>
      `;
      
      cambiarVista(true);
    });
  }

  // BOTÓN REGRESAR A LAS TARJETAS
  if (btnRegresar) {
    btnRegresar.addEventListener('click', () => cambiarVista(false));
  }

  // ALTERNADOR DE INTERFAZ (OCULTAR / MOSTRAR CON TAILWIND)
  function cambiarVista(irAMapa) {
    if (irAMapa) {
      vistaSeleccion.classList.add('hidden');
      vistaMapa.classList.remove('hidden');
      inicializarDots(); // Inyecta la malla interactiva
    } else {
      vistaMapa.classList.add('hidden');
      vistaSeleccion.classList.remove('hidden');
    }
  }

  // =======================================================
  // NUEVAS COORDENADAS UNIFORMES CALIBRADAS
  // =======================================================
  const columnas = [19.2, 40.2, 61.2, 82.2];    // Eje X (Columnas)
  const filas = [41.2, 53.8, 66.5, 79.2, 92.0];  // Eje Y (Filas)

  function inicializarDots() {
    contenedorDots.innerHTML = ''; 
    
    let contador = 0;
    for (let f = 0; f < filas.length; f++) {
      for (let c = 0; c < columnas.length; c++) {
        const dot = document.createElement('div');
        dot.className = 'dot-interactivo';
        dot.dataset.index = contador;
        
        // Posicionamiento dinámico uniforme en base a los arreglos
        dot.style.left = `${columnas[c]}%`;
        dot.style.top = `${filas[f]}%`;
        
        actualizarColorDot(dot, estadosAsientos[contador]);
        
        // Control de clic individual
        dot.addEventListener('click', (e) => {
          const index = e.target.dataset.index;
          inputAsientoId.value = `Asiento N° ${parseInt(index) + 1}`;
          
          estadosAsientos[index] = !estadosAsientos[index];
          actualizarColorDot(e.target, estadosAsientos[index]);
        });
        
        contenedorDots.appendChild(dot);
        contador++;
      }
    }
  }

  function actualizarColorDot(element, estaOcupado) {
    if (estaOcupado) {
      element.style.backgroundColor = '#EF4444'; // Rojo (Ocupado)
    } else {
      element.style.backgroundColor = '#10B981'; // Verde (Disponible)
    }
  }

  // =======================================================
  // SOLICITUD DE AULA COMPLETA (BLOQUEO MASIVO A ROJO)
  // =======================================================
  if (btnSolicitudAulaCompleta) {
    btnSolicitudAulaCompleta.addEventListener('click', () => {
      estadosAsientos = Array(20).fill(true);
      const dots = document.querySelectorAll('.dot-interactivo');
      dots.forEach(dot => actualizarColorDot(dot, true));
    });
  }

  if (btnLiberarAulaCompleta) {
    btnLiberarAulaCompleta.addEventListener('click', () => {
      estadosAsientos = Array(20).fill(false);
      const dots = document.querySelectorAll('.dot-interactivo');
      dots.forEach(dot => actualizarColorDot(dot, false));
      inputAsientoId.value = "Ninguno";
    });
  }
});