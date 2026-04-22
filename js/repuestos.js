// ════════════════════════════════════════════════════
// REPUESTOS - CATÁLOGO
// ════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    renderizarRepuestos();
    setupFiltrosRepuestos();
    setupBusquedaRepuestos();
});

function renderizarRepuestos(filtro = 'all', busqueda = '') {
    const grid = document.getElementById('repuestosGrid');
    grid.innerHTML = '';

    let repuestos = datos.repuestos;

    // Aplicar filtro de categoría
    if (filtro !== 'all') {
        repuestos = repuestos.filter(r => r.categoria === filtro);
    }

    // Aplicar búsqueda
    if (busqueda.trim()) {
        repuestos = repuestos.filter(r =>
            r.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
            r.marca.toLowerCase().includes(busqueda.toLowerCase())
        );
    }

    if (repuestos.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No se encontraron repuestos</p>';
        return;
    }

    repuestos.forEach(repuesto => {
        const card = document.createElement('div');
        card.className = 'repuesto-card';

        card.innerHTML = `
            <div style="font-size: 3rem; text-align: center; margin-bottom: 1rem;">${repuesto.emoji}</div>
            <h3>${repuesto.nombre}</h3>
            <div style="margin: 0.5rem 0; font-size: 0.9rem; color: #666;">
                <p><strong>Marca:</strong> ${repuesto.marca}</p>
                <p><strong>Categoría:</strong> ${repuesto.categoria}</p>
                <p><strong>Precio:</strong> <span style="color: #e01f1f; font-weight: bold;">${formatearMoneda(repuesto.precio)}</span></p>
            </div>
            <p style="margin: 1rem 0; color: #666; min-height: 60px;">${repuesto.descripcion}</p>
            <a href="https://wa.me/573001234567?text=Hola,%20me%20interesa%20el%20repuesto:%20${repuesto.nombre}" 
               class="btn-whatsapp" target="_blank">Consultar Disponibilidad</a>
        `;

        grid.appendChild(card);
    });
}

function setupFiltrosRepuestos() {
    const botonesFiltro = document.querySelectorAll('.filter-btn');

    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', function() {
            botonesFiltro.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filtro = this.dataset.filter;
            const busqueda = document.getElementById('searchRepuesto')?.value || '';
            renderizarRepuestos(filtro, busqueda);
        });
    });
}

function setupBusquedaRepuestos() {
    const inputBusqueda = document.getElementById('searchRepuesto');
    if (inputBusqueda) {
        inputBusqueda.addEventListener('input', function() {
            const filtroActivo = document.querySelector('.filter-btn.active');
            const filtro = filtroActivo?.dataset.filter || 'all';
            renderizarRepuestos(filtro, this.value);
        });
    }
}
