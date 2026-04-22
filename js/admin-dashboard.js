// ════════════════════════════════════════════════════
// ADMIN - DASHBOARD
// ════════════════════════════════════════════════════

let tabActual = 'dashboard';
let itemEnEdicion = null;

document.addEventListener('DOMContentLoaded', function() {
    verificarAdmin();
    inicializarDashboard();
});

function inicializarDashboard() {
    // Verificar admin
    if (!esAdmin()) {
        window.location.href = 'login.html';
        return;
    }

    // Cargar estadísticas
    actualizarEstadisticas();

    // Setup de navegación
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const tab = this.dataset.tab;

            if (tab === 'logout') {
                hacerLogout();
                return;
            }

            cambiarTab(tab);
        });
    });

    // Setup de tablas
    setupTablaMotos();
    setupTablaRepuestos();
    setupTablaServicios();

    // Setup de modal
    setupModal();
}

function cambiarTab(tab) {
    // Actualizar tabs
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(tab).classList.add('active');

    // Actualizar menu
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

    tabActual = tab;

    // Recargar datos
    if (tab === 'motos') renderizarTablaMotos();
    if (tab === 'repuestos') renderizarTablaRepuestos();
    if (tab === 'servicios') renderizarTablaServicios();
}

function actualizarEstadisticas() {
    const stats = obtenerEstadisticas();
    document.getElementById('statTotalMotos').textContent = stats.totalMotos;
    document.getElementById('statMotosDisponibles').textContent = stats.motosDisponibles;
    document.getElementById('statMotosVendidas').textContent = stats.motosVendidas;
    document.getElementById('statRepuestos').textContent = stats.totalRepuestos;
    document.getElementById('statServicios').textContent = stats.totalServicios;
}

// ════════════════════════════════════════════════════
// MOTOS
// ════════════════════════════════════════════════════

function setupTablaMotos() {
    document.getElementById('btnNuevaMoto')?.addEventListener('click', () => {
        itemEnEdicion = null;
        abrirModalMoto();
    });
    renderizarTablaMotos();
}

function renderizarTablaMotos() {
    const tbody = document.getElementById('motosList');
    tbody.innerHTML = '';

    datos.motos.forEach(moto => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${moto.marca}</td>
            <td>${moto.modelo}</td>
            <td>${moto.cc}</td>
            <td>${formatearMoneda(moto.precio)}</td>
            <td><span class="moto-estado ${moto.estado === 'DISPONIBLE' ? 'estado-disponible' : 'estado-vendido'}">${moto.estado}</span></td>
            <td>
                <button class="btn-sm btn-primary" onclick="editarMoto(${moto.id})">✏️ Editar</button>
                <button class="btn-sm" style="background: #666; color: white;" onclick="toggleEstadoMoto(${moto.id})">🔄 Estado</button>
                <button class="btn-sm" style="background: #dc3545; color: white;" onclick="eliminarMoto(${moto.id})">🗑️ Eliminar</button>
            </td>
        `;
    });
}

function abrirModalMoto(motoId = null) {
    const modal = document.getElementById('modalForm');
    const title = document.getElementById('modalTitle');
    const formFields = document.getElementById('formFields');

    if (motoId) {
        const moto = datos.motos.find(m => m.id === motoId);
        itemEnEdicion = moto;
        title.textContent = `Editar Moto: ${moto.marca} ${moto.modelo}`;

        formFields.innerHTML = `
            <div class="form-group">
                <label>Marca</label>
                <input type="text" id="marca" value="${moto.marca}" required>
            </div>
            <div class="form-group">
                <label>Modelo</label>
                <input type="text" id="modelo" value="${moto.modelo}" required>
            </div>
            <div class="form-group">
                <label>CC</label>
                <input type="number" id="cc" value="${moto.cc}" required>
            </div>
            <div class="form-group">
                <label>Año</label>
                <input type="number" id="anio" value="${moto.anio}" required>
            </div>
            <div class="form-group">
                <label>Precio</label>
                <input type="number" id="precio" value="${moto.precio}" required>
            </div>
            <div class="form-group">
                <label>Descripción</label>
                <textarea id="descripcion" required>${moto.descripcion}</textarea>
            </div>
            <div class="form-group">
                <label>Estado</label>
                <select id="estado">
                    <option value="DISPONIBLE" ${moto.estado === 'DISPONIBLE' ? 'selected' : ''}>DISPONIBLE</option>
                    <option value="VENDIDO" ${moto.estado === 'VENDIDO' ? 'selected' : ''}>VENDIDO</option>
                </select>
            </div>
            <div class="form-group">
                <label>Imagen de la Moto</label>
                <div class="image-upload-container">
                    <input type="file" id="imagenInput" accept="image/*" style="display: none;">
                    <div class="image-preview" id="imagePreview">
                        ${moto.imagen ? `<img src="${moto.imagen}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 10px; display: block; margin: 0 auto;">` : '<div class="upload-placeholder">📷 Click para subir imagen</div>'}
                    </div>
                    <button type="button" class="btn-secondary" onclick="document.getElementById('imagenInput').click()" style="width: 100%; margin-top: 10px;">
                        ${moto.imagen ? '🔄 Cambiar Imagen' : '📷 Subir Imagen'}
                    </button>
                    <input type="hidden" id="imagenPath" value="${moto.imagen || ''}">
                </div>
                <small style="color: #666; font-size: 0.85rem; margin-top: 5px; display: block;">
                    Formatos: JPG, PNG, WebP. Tamaño máximo: 2MB. La imagen se guardará automáticamente.
                </small>
            </div>
        `;
    } else {
        itemEnEdicion = null;
        title.textContent = 'Nueva Motocicleta';
        formFields.innerHTML = `
            <div class="form-group">
                <label>Marca</label>
                <input type="text" id="marca" required>
            </div>
            <div class="form-group">
                <label>Modelo</label>
                <input type="text" id="modelo" required>
            </div>
            <div class="form-group">
                <label>CC</label>
                <input type="number" id="cc" required>
            </div>
            <div class="form-group">
                <label>Año</label>
                <input type="number" id="anio" required>
            </div>
            <div class="form-group">
                <label>Precio</label>
                <input type="number" id="precio" required>
            </div>
            <div class="form-group">
                <label>Descripción</label>
                <textarea id="descripcion" required></textarea>
            </div>
            <div class="form-group">
                <label>Imagen de la Moto</label>
                <div class="image-upload-container">
                    <input type="file" id="imagenInput" accept="image/*" style="display: none;">
                    <div class="image-preview" id="imagePreview">
                        <div class="upload-placeholder">📷 Click para subir imagen</div>
                    </div>
                    <button type="button" class="btn-secondary" onclick="document.getElementById('imagenInput').click()" style="width: 100%; margin-top: 10px;">
                        📷 Subir Imagen
                    </button>
                    <input type="hidden" id="imagenPath" value="">
                </div>
                <small style="color: #666; font-size: 0.85rem; margin-top: 5px; display: block;">
                    Formatos: JPG, PNG, WebP. Tamaño máximo: 2MB. La imagen se guardará automáticamente.
                </small>
            </div>
        `;
    }

    modal.classList.add('active');
    
    // Setup de carga de imagen
    setupImageUpload();
}

function editarMoto(id) {
    abrirModalMoto(id);
}

function toggleEstadoMoto(id) {
    const moto = datos.motos.find(m => m.id === id);
    if (moto) {
        moto.estado = moto.estado === 'DISPONIBLE' ? 'VENDIDO' : 'DISPONIBLE';
        guardarDatos();
        renderizarTablaMotos();
        actualizarEstadisticas();
    }
}

function eliminarMoto(id) {
    if (confirm('¿Estás seguro de que quieres eliminar esta moto?')) {
        datos.motos = datos.motos.filter(m => m.id !== id);
        guardarDatos();
        renderizarTablaMotos();
        actualizarEstadisticas();
    }
}

// ════════════════════════════════════════════════════
// REPUESTOS
// ════════════════════════════════════════════════════

function setupTablaRepuestos() {
    document.getElementById('btnNuevoRepuesto')?.addEventListener('click', () => {
        itemEnEdicion = null;
        abrirModalRepuesto();
    });
    renderizarTablaRepuestos();
}

function renderizarTablaRepuestos() {
    const tbody = document.getElementById('repuestosList');
    tbody.innerHTML = '';

    datos.repuestos.forEach(r => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${r.nombre}</td>
            <td>${r.marca}</td>
            <td>${r.categoria}</td>
            <td>${formatearMoneda(r.precio)}</td>
            <td>
                <button class="btn-sm btn-primary" onclick="editarRepuesto(${r.id})">✏️ Editar</button>
                <button class="btn-sm" style="background: #dc3545; color: white;" onclick="eliminarRepuesto(${r.id})">🗑️ Eliminar</button>
            </td>
        `;
    });
}

function abrirModalRepuesto(repuestoId = null) {
    const modal = document.getElementById('modalForm');
    const title = document.getElementById('modalTitle');
    const formFields = document.getElementById('formFields');

    if (repuestoId) {
        const r = datos.repuestos.find(rep => rep.id === repuestoId);
        itemEnEdicion = r;
        title.textContent = `Editar Repuesto: ${r.nombre}`;
        formFields.innerHTML = `
            <div class="form-group">
                <label>Nombre</label>
                <input type="text" id="nombre" value="${r.nombre}" required>
            </div>
            <div class="form-group">
                <label>Marca</label>
                <input type="text" id="marca" value="${r.marca}" required>
            </div>
            <div class="form-group">
                <label>Precio</label>
                <input type="number" id="precio" value="${r.precio}" required>
            </div>
            <div class="form-group">
                <label>Descripción</label>
                <textarea id="descripcion" required>${r.descripcion}</textarea>
            </div>
            <div class="form-group">
                <label>Categoría</label>
                <select id="categoria">
                    <option value="Motor" ${r.categoria === 'Motor' ? 'selected' : ''}>Motor</option>
                    <option value="Frenos" ${r.categoria === 'Frenos' ? 'selected' : ''}>Frenos</option>
                    <option value="Suspensión" ${r.categoria === 'Suspensión' ? 'selected' : ''}>Suspensión</option>
                    <option value="Eléctrico" ${r.categoria === 'Eléctrico' ? 'selected' : ''}>Eléctrico</option>
                    <option value="Transmisión" ${r.categoria === 'Transmisión' ? 'selected' : ''}>Transmisión</option>
                    <option value="Lubricantes" ${r.categoria === 'Lubricantes' ? 'selected' : ''}>Lubricantes</option>
                </select>
            </div>
        `;
    } else {
        itemEnEdicion = null;
        title.textContent = 'Nuevo Repuesto';
        formFields.innerHTML = `
            <div class="form-group">
                <label>Nombre</label>
                <input type="text" id="nombre" required>
            </div>
            <div class="form-group">
                <label>Marca</label>
                <input type="text" id="marca" required>
            </div>
            <div class="form-group">
                <label>Precio</label>
                <input type="number" id="precio" required>
            </div>
            <div class="form-group">
                <label>Descripción</label>
                <textarea id="descripcion" required></textarea>
            </div>
            <div class="form-group">
                <label>Categoría</label>
                <select id="categoria">
                    <option value="Motor">Motor</option>
                    <option value="Frenos">Frenos</option>
                    <option value="Suspensión">Suspensión</option>
                    <option value="Eléctrico">Eléctrico</option>
                    <option value="Transmisión">Transmisión</option>
                    <option value="Lubricantes">Lubricantes</option>
                </select>
            </div>
        `;
    }

    modal.classList.add('active');
}

function editarRepuesto(id) {
    abrirModalRepuesto(id);
}

function eliminarRepuesto(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este repuesto?')) {
        datos.repuestos = datos.repuestos.filter(r => r.id !== id);
        guardarDatos();
        renderizarTablaRepuestos();
        actualizarEstadisticas();
    }
}

// ════════════════════════════════════════════════════
// SERVICIOS
// ════════════════════════════════════════════════════

function setupTablaServicios() {
    document.getElementById('btnNuevoServicio')?.addEventListener('click', () => {
        itemEnEdicion = null;
        abrirModalServicio();
    });
    renderizarTablaServicios();
}

function renderizarTablaServicios() {
    const tbody = document.getElementById('serviciosList');
    tbody.innerHTML = '';

    datos.servicios.forEach(s => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${s.nombre}</td>
            <td>${s.descripcion.substring(0, 50)}...</td>
            <td>${s.icono}</td>
            <td>
                <button class="btn-sm btn-primary" onclick="editarServicio(${s.id})">✏️ Editar</button>
                <button class="btn-sm" style="background: #dc3545; color: white;" onclick="eliminarServicio(${s.id})">🗑️ Eliminar</button>
            </td>
        `;
    });
}

function abrirModalServicio(servicioId = null) {
    const modal = document.getElementById('modalForm');
    const title = document.getElementById('modalTitle');
    const formFields = document.getElementById('formFields');

    if (servicioId) {
        const s = datos.servicios.find(srv => srv.id === servicioId);
        itemEnEdicion = s;
        title.textContent = `Editar Servicio: ${s.nombre}`;
        formFields.innerHTML = `
            <div class="form-group">
                <label>Nombre</label>
                <input type="text" id="nombre" value="${s.nombre}" required>
            </div>
            <div class="form-group">
                <label>Descripción</label>
                <textarea id="descripcion" required>${s.descripcion}</textarea>
            </div>
            <div class="form-group">
                <label>Icono (emoji)</label>
                <input type="text" id="icono" value="${s.icono}" required>
            </div>
        `;
    } else {
        itemEnEdicion = null;
        title.textContent = 'Nuevo Servicio';
        formFields.innerHTML = `
            <div class="form-group">
                <label>Nombre</label>
                <input type="text" id="nombre" required>
            </div>
            <div class="form-group">
                <label>Descripción</label>
                <textarea id="descripcion" required></textarea>
            </div>
            <div class="form-group">
                <label>Icono (emoji)</label>
                <input type="text" id="icono" required>
            </div>
        `;
    }

    modal.classList.add('active');
}

function editarServicio(id) {
    abrirModalServicio(id);
}

function eliminarServicio(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este servicio?')) {
        datos.servicios = datos.servicios.filter(s => s.id !== id);
        guardarDatos();
        renderizarTablaServicios();
        actualizarEstadisticas();
    }
}

// ════════════════════════════════════════════════════
// MODAL
// ════════════════════════════════════════════════════

function setupModal() {
    const modal = document.getElementById('modalForm');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('itemForm');

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSaveItem();
    });
}

function handleSaveItem() {
    const modal = document.getElementById('modalForm');

    if (tabActual === 'motos') {
        const marca = document.getElementById('marca').value;
        const modelo = document.getElementById('modelo').value;
        const cc = parseInt(document.getElementById('cc').value);
        const anio = parseInt(document.getElementById('anio').value);
        const precio = parseInt(document.getElementById('precio').value);
        const descripcion = document.getElementById('descripcion').value;
        const estado = document.getElementById('estado')?.value || 'DISPONIBLE';

        if (itemEnEdicion) {
            itemEnEdicion.marca = marca;
            itemEnEdicion.modelo = modelo;
            itemEnEdicion.cc = cc;
            itemEnEdicion.anio = anio;
            itemEnEdicion.precio = precio;
            itemEnEdicion.descripcion = descripcion;
            itemEnEdicion.estado = estado;
        } else {
            datos.motos.push({
                id: Math.max(...datos.motos.map(m => m.id), 0) + 1,
                marca, modelo, cc, anio, precio, descripcion, estado, emoji: '🏍️'
            });
        }
        renderizarTablaMotos();
    } else if (tabActual === 'repuestos') {
        const nombre = document.getElementById('nombre').value;
        const marca = document.getElementById('marca').value;
        const precio = parseInt(document.getElementById('precio').value);
        const descripcion = document.getElementById('descripcion').value;
        const categoria = document.getElementById('categoria').value;

        if (itemEnEdicion) {
            itemEnEdicion.nombre = nombre;
            itemEnEdicion.marca = marca;
            itemEnEdicion.precio = precio;
            itemEnEdicion.descripcion = descripcion;
            itemEnEdicion.categoria = categoria;
        } else {
            datos.repuestos.push({
                id: Math.max(...datos.repuestos.map(r => r.id), 0) + 1,
                nombre, marca, precio, descripcion, categoria, emoji: '🔩'
            });
        }
        renderizarTablaRepuestos();
    } else if (tabActual === 'servicios') {
        const nombre = document.getElementById('nombre').value;
        const descripcion = document.getElementById('descripcion').value;
        const icono = document.getElementById('icono').value;

        if (itemEnEdicion) {
            itemEnEdicion.nombre = nombre;
            itemEnEdicion.descripcion = descripcion;
            itemEnEdicion.icono = icono;
        } else {
            datos.servicios.push({
                id: Math.max(...datos.servicios.map(s => s.id), 0) + 1,
                nombre, descripcion, icono
            });
        }
        renderizarTablaServicios();
    }

    guardarDatos();
    actualizarEstadisticas();
    modal.classList.remove('active');
}

// ════════════════════════════════════════════════════
// SISTEMA DE CARGA DE IMÁGENES
// ════════════════════════════════════════════════════

function setupImageUpload() {
    const input = document.getElementById('imagenInput');
    const preview = document.getElementById('imagePreview');
    const hiddenPath = document.getElementById('imagenPath');
    
    if (!input || !preview || !hiddenPath) return;
    
    input.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('El archivo es demasiado grande. Máximo 2MB.');
                input.value = '';
                return;
            }
            
            if (!file.type.match('image.*')) {
                alert('Por favor, selecciona un archivo de imagen válido.');
                input.value = '';
                return;
            }
            
            // Mostrar preview
            const reader = new FileReader();
            reader.onload = function(e) {
                preview.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 10px; display: block; margin: 0 auto;">`;
            };
            reader.readAsDataURL(file);
        }
    });
}

async function uploadImage(file, motoId, marca, modelo) {
    // Simular subida de imagen (en producción esto iría a un servidor)
    return new Promise((resolve) => {
        setTimeout(() => {
            // Generar nombre de archivo
            const fileName = `${motoId}_${marca.toLowerCase().replace(/\s+/g, '_')}_${modelo.toLowerCase().replace(/\s+/g, '_')}.jpg`;
            const imagePath = `images/motos/${fileName}`;
            
            // En un entorno real, aquí subirías el archivo al servidor
            // Por ahora, simulamos que se ha subido
            console.log('Imagen subida:', imagePath);
            
            resolve(imagePath);
        }, 1000);
    });
}

// Actualizar la función handleSaveItem para incluir imágenes
const originalHandleSaveItem = handleSaveItem;
handleSaveItem = async function() {
    const modal = document.getElementById('modalForm');

    if (tabActual === 'motos') {
        const marca = document.getElementById('marca').value;
        const modelo = document.getElementById('modelo').value;
        const cc = parseInt(document.getElementById('cc').value);
        const anio = parseInt(document.getElementById('anio').value);
        const precio = parseInt(document.getElementById('precio').value);
        const descripcion = document.getElementById('descripcion').value;
        const estado = document.getElementById('estado')?.value || 'DISPONIBLE';
        const imagenInput = document.getElementById('imagenInput');
        const imagenPath = document.getElementById('imagenPath');
        
        // Manejar imagen
        let imagePath = imagenPath.value;
        
        if (imagenInput.files && imagenInput.files[0]) {
            // Nueva imagen seleccionada
            const newMotoId = itemEnEdicion ? itemEnEdicion.id : (Math.max(...datos.motos.map(m => m.id), 0) + 1);
            
            try {
                imagePath = await uploadImage(imagenInput.files[0], newMotoId, marca, modelo);
                imagenPath.value = imagePath;
            } catch (error) {
                console.error('Error al subir imagen:', error);
                alert('Error al subir la imagen. Inténtalo de nuevo.');
                return;
            }
        }

        if (itemEnEdicion) {
            itemEnEdicion.marca = marca;
            itemEnEdicion.modelo = modelo;
            itemEnEdicion.cc = cc;
            itemEnEdicion.anio = anio;
            itemEnEdicion.precio = precio;
            itemEnEdicion.descripcion = descripcion;
            itemEnEdicion.estado = estado;
            itemEnEdicion.imagen = imagePath || itemEnEdicion.imagen;
        } else {
            datos.motos.push({
                id: Math.max(...datos.motos.map(m => m.id), 0) + 1,
                marca, modelo, cc, anio, precio, descripcion, estado, 
                emoji: '🏍️',
                imagen: imagePath || ''
            });
        }
        renderizarTablaMotos();
    } else if (tabActual === 'repuestos') {
        const nombre = document.getElementById('nombre').value;
        const marca = document.getElementById('marca').value;
        const precio = parseInt(document.getElementById('precio').value);
        const descripcion = document.getElementById('descripcion').value;
        const categoria = document.getElementById('categoria').value;

        if (itemEnEdicion) {
            itemEnEdicion.nombre = nombre;
            itemEnEdicion.marca = marca;
            itemEnEdicion.precio = precio;
            itemEnEdicion.descripcion = descripcion;
            itemEnEdicion.categoria = categoria;
        } else {
            datos.repuestos.push({
                id: Math.max(...datos.repuestos.map(r => r.id), 0) + 1,
                nombre, marca, precio, descripcion, categoria, emoji: '🔩'
            });
        }
        renderizarTablaRepuestos();
    } else if (tabActual === 'servicios') {
        const nombre = document.getElementById('nombre').value;
        const descripcion = document.getElementById('descripcion').value;
        const icono = document.getElementById('icono').value;

        if (itemEnEdicion) {
            itemEnEdicion.nombre = nombre;
            itemEnEdicion.descripcion = descripcion;
            itemEnEdicion.icono = icono;
        } else {
            datos.servicios.push({
                id: Math.max(...datos.servicios.map(s => s.id), 0) + 1,
                nombre, descripcion, icono
            });
        }
        renderizarTablaServicios();
    }

    guardarDatos();
    actualizarEstadisticas();
    modal.classList.remove('active');
};
