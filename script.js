/* =====================================
   PARA MI SAMU ♡
   FUNCIONAMIENTO DE LA PÁGINA
===================================== */


/* 1. CAMBIAR ENTRE PANTALLAS */

function mostrarPantalla(nombre) {

    // Obtener todas las pantallas
    const pantallas = document.querySelectorAll('.pantalla');

    // Ocultar todas
    pantallas.forEach(pantalla => {
        pantalla.classList.remove('activa');
    });

    // Mostrar la pantalla seleccionada
    const pantallaSeleccionada = document.getElementById(nombre);

    if (pantallaSeleccionada) {
        pantallaSeleccionada.classList.add('activa');
    }

    // Volver al inicio de la pantalla
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}


/* 2. CONTADOR DE NUESTRO TIEMPO */

function actualizarReloj() {

    // Fecha en la que comenzó nuestra historia
    // 28 de abril de 2023

    const fechaInicio = new Date(
        2023,
        3,
        28,
        0,
        0,
        0
    );

    // Fecha y hora actual
    const ahora = new Date();

    // Diferencia entre ambas fechas
    const diferencia = ahora - fechaInicio;

    // Evitar valores negativos
    if (diferencia < 0) {
        return;
    }

    // Convertir milisegundos
    const segundosTotales = Math.floor(
        diferencia / 1000
    );

    const dias = Math.floor(
        segundosTotales / 86400
    );

    const horas = Math.floor(
        (segundosTotales % 86400) / 3600
    );

    const minutos = Math.floor(
        (segundosTotales % 3600) / 60
    );

    const segundos = segundosTotales % 60;


    // Mostrar resultados en la página

    document.getElementById('dias').textContent =
        dias.toLocaleString('es-CO');

    document.getElementById('horas').textContent =
        String(horas).padStart(2, '0');

    document.getElementById('minutos').textContent =
        String(minutos).padStart(2, '0');

    document.getElementById('segundos').textContent =
        String(segundos).padStart(2, '0');

}


/* 3. INICIAR EL CONTADOR */

actualizarReloj();

// Actualizar cada segundo
setInterval(actualizarReloj, 1000);


/* =====================================
   FIN DEL JAVASCRIPT
===================================== */
