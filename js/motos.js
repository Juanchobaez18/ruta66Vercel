// ════════════════════════════════════════════════════
// MOTOS - CATÁLOGO
// ════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    renderizarMotos();
    setupFiltros();
    setupBusqueda();
});

function renderizarMotos(filtro = 'all', busqueda = '') {
    const grid = document.getElementById('motosGrid');
    grid.innerHTML = '';

    let motos = datos.motos;

    // Aplicar filtro de estado
    if (filtro !== 'all') {
        motos = motos.filter(m => m.estado === filtro);
    }

    // Aplicar búsqueda
    if (busqueda.trim()) {
        motos = motos.filter(m =>
            m.marca.toLowerCase().includes(busqueda.toLowerCase()) ||
            m.modelo.toLowerCase().includes(busqueda.toLowerCase())
        );
    }

    if (motos.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No se encontraron motocicletas</p>';
        return;
    }

    motos.forEach(moto => {
        const card = document.createElement('div');
        card.className = 'moto-card';
        const estaVendida = moto.estado === 'VENDIDO';

        card.innerHTML = `
            <div style="position: relative; margin-bottom: 1rem;">
                <img src="${moto.imagen}" alt="${moto.marca} ${moto.modelo}" 
                     style="width: 100%; height: 200px; object-fit: cover; border-radius: 10px;"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
                     loading="lazy">
                <div style="font-size: 4rem; text-align: center; color: #ddd; display: none; padding: 2rem 0;">${moto.emoji}</div>
                ${estaVendida ? '<div style="position: absolute; top: 10px; right: 10px; background: red; color: white; padding: 0.5rem 1rem; border-radius: 20px; font-weight: bold; font-size: 0.8rem; text-transform: uppercase; box-shadow: 0 2px 10px rgba(0,0,0,0.3);">Vendido</div>' : ''}
            </div>
            <h3>${moto.marca} ${moto.modelo}</h3>
            <span class="moto-estado ${estaVendida ? 'estado-vendido' : 'estado-disponible'}">
                ${estaVendida ? 'VENDIDO' : 'DISPONIBLE'}
            </span>
            <div style="margin: 0.5rem 0; font-size: 0.9rem; color: #666;">
                <p><strong>CC:</strong> ${moto.cc}</p>
                <p><strong>Año:</strong> ${moto.anio}</p>
                <p><strong>Precio:</strong> ${formatearMoneda(moto.precio)}</p>
            </div>
            <p style="margin: 1rem 0; color: #666; min-height: 60px;">${moto.descripcion}</p>
            ${estaVendida ? 
                '<button class="btn-primary" disabled style="opacity: 0.5; cursor: not-allowed;">VENDIDA</button>' : 
                `<a href="https://wa.me/573222169679?text=Hola,%20me%20interesa%20la%20${moto.marca}%20${moto.modelo}%20${moto.cc}cc" 
                    class="btn-whatsapp" target="_blank">Consultar por WhatsApp</a>`
            }
        `;

        grid.appendChild(card);
    });
}

function setupFiltros() {
    const botonesFiltro = document.querySelectorAll('.filter-btn');

    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', function() {
            botonesFiltro.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filtro = this.dataset.filter;
            const busqueda = document.getElementById('searchMoto')?.value || '';
            renderizarMotos(filtro, busqueda);
        });
    });
}

function setupBusqueda() {
    const inputBusqueda = document.getElementById('searchMoto');
    if (inputBusqueda) {
        inputBusqueda.addEventListener('input', function() {
            const filtroActivo = document.querySelector('.filter-btn.active');
            const filtro = filtroActivo?.dataset.filter || 'all';
            renderizarMotos(filtro, this.value);
        });
    }
}
