// ════════════════════════════════════════════════════
// SERVICIOS - CATÁLOGO
// ════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    renderizarServicios();
});

function renderizarServicios() {
    const grid = document.getElementById('serviciosGrid');
    grid.innerHTML = '';

    datos.servicios.forEach(servicio => {
        const card = document.createElement('div');
        card.className = 'servicio-card';

        card.innerHTML = `
            <div style="font-size: 4rem; text-align: center; margin-bottom: 1rem;">${servicio.icono}</div>
            <h3>${servicio.nombre}</h3>
            <p style="margin: 1rem 0; color: #666;">${servicio.descripcion}</p>
            <a href="https://wa.me/573001234567?text=Hola,%20me%20interesa%20el%20servicio%20de%20${servicio.nombre}" 
               class="btn-whatsapp" target="_blank">Solicitar Servicio</a>
        `;

        grid.appendChild(card);
    });
}
