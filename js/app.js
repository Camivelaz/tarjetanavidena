import { crearEscena } from './escena3d.js';
import { iniciarNieve } from './efectos.js';

const portada = document.getElementById('portada');
const botonAbrir = document.getElementById('abrirLibro');
const botonCerrar = document.getElementById('cerrarLibro');

const botonActualizar = document.getElementById('actualizar');
const botonAnimar = document.getElementById('animar');
const botonReiniciar = document.getElementById('reiniciar');

const tituloMensaje = document.getElementById('tituloMensaje');
const mensaje = document.getElementById('mensaje');
const firmaMensaje = document.getElementById('firmaMensaje');

const nuevoTitulo = document.getElementById('nuevoTitulo');
const nuevoMensaje = document.getElementById('nuevoMensaje');
const nuevaFirma = document.getElementById('nuevaFirma');

const indicacion = document.getElementById('indicacion');

const contenedorEscena = document.getElementById('escena3d');

let escena3D = null;

try {
    escena3D = crearEscena(contenedorEscena);
} catch (error) {
    console.error('Error al cargar la escena:', error);
    contenedorEscena.innerHTML =
        '<p class="cargando">No se pudo cargar la escena 3D. Revisa tu conexión.</p>';
}

const nieve = iniciarNieve();

let libroAbierto = false;

function abrirLibro() {
    libroAbierto = true;

    portada.classList.add('abierta');
    botonCerrar.hidden = false;
    botonAbrir.textContent = 'Cerrar regalo';

    indicacion.textContent =
        '✨ ¡Que comience la magia de la Navidad! ✨';
}

function cerrarLibro() {
    libroAbierto = false;

    portada.classList.remove('abierta');
    botonCerrar.hidden = true;
    botonAbrir.textContent = 'Abrir regalo';

    indicacion.textContent =
        '✨ Presiona «Abrir regalo» para descubrir la sorpresa ✨';
}

botonAbrir.addEventListener('click', () => {
    if (libroAbierto) {
        cerrarLibro();
    } else {
        abrirLibro();
    }
});

botonCerrar.addEventListener('click', cerrarLibro);

// ACTUALIZAR MENSAJE

botonActualizar.addEventListener('click', () => {
    tituloMensaje.textContent =
        nuevoTitulo.value.trim() || '¡Feliz Navidad!';

    mensaje.textContent =
        nuevoMensaje.value.trim() || 'Que tengas una Navidad maravillosa.';

    firmaMensaje.textContent =
        nuevaFirma.value.trim() || 'Alguien especial';

    if (!libroAbierto) {
        abrirLibro();
    }

    botonActualizar.textContent = '✓ Tarjeta actualizada';

    setTimeout(() => {
        botonActualizar.textContent = '✨ Actualizar tarjeta';
    }, 1800);
});

// ACTIVAR O DESACTIVAR NIEVE

let magiaActiva = true;

botonAnimar.addEventListener('click', () => {
    magiaActiva = nieve.alternar();

    botonAnimar.textContent = magiaActiva
        ? '❄ Desactivar magia'
        : '✨ Activar magia';
});

// REINICIAR

const tituloOriginal = '¡Feliz Navidad!';

const mensajeOriginal = `Que esta Navidad esté llena de momentos bonitos,
sonrisas sinceras y personas especiales.

Que cada día traiga una nueva razón para sonreír
y que nunca se apague la magia de estas fechas.

¡Te deseo una Navidad maravillosa!`;

const firmaOriginal = 'Alguien especial';

botonReiniciar.addEventListener('click', () => {
    nuevoTitulo.value = tituloOriginal;
    nuevoMensaje.value = mensajeOriginal;
    nuevaFirma.value = firmaOriginal;

    tituloMensaje.textContent = tituloOriginal;
    mensaje.textContent = mensajeOriginal;
    firmaMensaje.textContent = firmaOriginal;

    cerrarLibro();

    indicacion.textContent =
        '✨ Tu libro ha vuelto a su estado original ✨';
});

window.addEventListener('load', () => {
    document.body.classList.add('cargado');
});

console.log('🎄 Tarjeta navideña lista.');