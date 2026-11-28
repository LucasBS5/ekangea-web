/* =========================================================
   Modal de trabajos, activaciones y sentidos:
   apertura, cierre y lightbox.
   Se usa delegación de eventos sobre document, de modo que el clic
   funciona aunque otro script modifique o reemplace los elementos.
   ========================================================= */

(function () {
    'use strict';

    const lightbox = document.getElementById('lightbox');
    const lightboxImagen = document.getElementById('lightboxImagen');
    let disparador = null; // elemento que abrió el modal (para devolver el foco)

    function abrirProyecto(id) {
        const modal = document.getElementById('modal-' + id);
        if (!modal) {
            console.warn('[modal.js] No existe un elemento con id="modal-' + id + '" en el HTML.');
            return;
        }
        modal.classList.add('activo');
        document.body.style.overflow = 'hidden';
        const cerrar = modal.querySelector('.modal-cerrar');
        if (cerrar) cerrar.focus();
    }

    function cerrarProyectos() {
        document.querySelectorAll('.proyecto-modal.activo')
            .forEach(function (m) {
                m.classList.remove('activo');
                m.querySelectorAll('audio, video').forEach(function (medio) { medio.pause(); });
            });
        document.body.style.overflow = '';
        if (disparador) { disparador.focus(); disparador = null; }
    }

    function abrirLightbox(src, alt) {
        lightboxImagen.src = src;
        lightboxImagen.alt = alt || 'Imagen ampliada';
        lightbox.classList.add('activo');
    }

    function cerrarLightbox() {
        lightbox.classList.remove('activo');
    }

    // Clics: se resuelven todos desde un único oyente
    document.addEventListener('click', function (e) {
        const objetivo = e.target;

        // 1) Lightbox abierto: cualquier clic lo cierra
        if (lightbox.classList.contains('activo')) {
            cerrarLightbox();
            return;
        }

        // 2) Imagen interna de un modal: se amplía
        const imagen = objetivo.closest('.modal-imagen');
        if (imagen) {
            abrirLightbox(imagen.src, imagen.alt);
            return;
        }

        // 3) Botón de cierre o fondo oscuro del modal
        const modalAbierto = objetivo.closest('.proyecto-modal');
        if (modalAbierto) {
            if (objetivo === modalAbierto || objetivo.closest('.modal-cerrar')) {
                cerrarProyectos();
            }
            return;
        }

        // 4) Elemento que dispara un modal
        const disparo = objetivo.closest('[data-proyecto]');
        if (disparo) {
            disparador = disparo;
            abrirProyecto(disparo.dataset.proyecto);
        }
    });

    // Teclado: Enter o Espacio sobre elementos que no son <button>
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (lightbox.classList.contains('activo')) {
                cerrarLightbox();
            } else {
                cerrarProyectos();
            }
            return;
        }

        if (e.key === 'Enter' || e.key === ' ') {
            const el = e.target.closest && e.target.closest('[data-proyecto]:not(button)');
            if (el) {
                e.preventDefault();
                el.click();
            }
        }
    });
})();
