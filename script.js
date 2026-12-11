document.addEventListener('DOMContentLoaded', () => {
    // 1. ACORDEÓN DEL ÍNDICE DE CONTENIDOS
    const acordeon = document.getElementById('acordeonIndice');
    const btnAcordeon = document.getElementById('btnAcordeon');
    const contenidoAcordeon = document.getElementById('contenidoAcordeon');

    if (btnAcordeon && acordeon && contenidoAcordeon) {
        btnAcordeon.addEventListener('click', () => {
            const estaAbierto = acordeon.classList.toggle('abierto');
            btnAcordeon.setAttribute('aria-expanded', estaAbierto);
            contenidoAcordeon.style.maxHeight = estaAbierto
            ? contenidoAcordeon.scrollHeight + 'px' : null
        });
    }

    const enlaces = document.getElementById('.lista-indice a');
    if (enlaces && enlaces.length > 0) {
        enlaces.forEach((enlace) => {
            enlace.addEventListener('click', () => {
                enlaces.forEach((item) => item.classList.remove('activo'));
                enlace.classList.add('activo');
            });
        });
    }

    // 2. CONFIGURACIÓN DE LA BARRA DE META HACIA GOOGLE PLAY ($25 USD)
    const recaudadoUSD = 0.0; // <-- Cambia para progreso
    const metaUSD = 35.0;

    const porcentaje = Math.min(100, Math.round((recaudadoUSD / metaUSD) * 100));
    const textoMeta = document.getElementById('textoMeta');
    const barraMeta = document.getElementById('barraMeta');

    if (textoMeta && barraMeta) {
        textoMeta.textContent = `$${recaudadoUSD.toFixed(2)} / $${metaUSD.toFixed(2)} USD (${porcentaje}%)`;
        barraMeta.value = porcentaje;
    }

    // 3. ACORDEÓN DE METODOS DE APOYO
    const acordeonPagos = document.getElementById('acordeonPagos');
    const btnAcordeonPagos = document.getElementById('btnAcordeonPagos');
    const contenidoAcordeonPagos = document.getElementById('contenidoAcordeonPagos');

    if (btnAcordeonPagos && acordeonPagos && contenidoAcordeonPagos) {
        btnAcordeonPagos.addEventListener('click', () => {
            const abierto = acordeonPagos.classList.toggle('abierto');
            btnAcordeonPagos.setAttribute('aria-expanded', abierto);
            contenidoAcordeonPagos.style.maxHeight = abierto
              ? contenidoAcordeonPagos.scrollHeight + 'px' : null;
        });
    }

    // 4. BOTONES DE COPIADO RAPIDO
    const botonesCopiar = document.querySelectorAll('.btn-copiar');
    if (botonesCopiar && botonesCopiar.length > 0) {
        botonesCopiar.forEach((boton) => {
            boton.addEventListener('click', () => {
                const texto = boton.getAttribute('data-copiar');
                if (texto) {
                    navigator.clipboard.writeText(texto).then(() => {
                        const textoOriginal = boton.textContent;
                        boton.textContent = '¡Copiado!';
                        setTimeout(() => {
                            boton.textContent = textoOriginal;
                        }, 1800);
                    });
                }
            });
        });
    }
});