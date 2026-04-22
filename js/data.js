// ════════════════════════════════════════════════════
// DATOS LOCALES - BASE DE DATOS EN MEMORIA
// ════════════════════════════════════════════════════

let datos = {
    admin: {
        email: 'ruta66@admin.com',
        password: '123456'
    },
    motos: [
        { id: 1, marca: 'Yamaha', modelo: 'FZ 150', cc: 150, anio: 2023, precio: 6500000, descripcion: 'Moto deportiva ideal para ciudad. Excelente rendimiento de combustible.', estado: 'DISPONIBLE', emoji: '🏍️', imagen: 'images/motos/1_yamaha_fz150.jpg' },
        { id: 2, marca: 'Honda', modelo: 'CB 190R', cc: 190, anio: 2022, precio: 7200000, descripcion: 'Motor de 190cc de alto rendimiento. Frenos de disco delanteros y traseros.', estado: 'DISPONIBLE', emoji: '🏍️', imagen: 'images/motos/2_honda_cb190r.jpg' },
        { id: 3, marca: 'Suzuki', modelo: 'GN 125', cc: 125, anio: 2024, precio: 4800000, descripcion: 'Clásica y confiable. Perfecta para el día a día.', estado: 'VENDIDO', emoji: '🛵', imagen: 'images/motos/3_suzuki_gn125.jpg' },
        { id: 4, marca: 'KTM', modelo: 'Duke 200', cc: 200, anio: 2023, precio: 9500000, descripcion: 'Moto naked de alto performance.', estado: 'DISPONIBLE', emoji: '🏍️', imagen: 'images/motos/4_ktm_duke200.jpg' },
        { id: 5, marca: 'Bajaj', modelo: 'Pulsar NS 200', cc: 200, anio: 2024, precio: 8200000, descripcion: 'Naked sport con motor DTS-i.', estado: 'DISPONIBLE', emoji: '🏍️', imagen: 'images/motos/5_bajaj_pulsarns200.jpg' }
    ],
    repuestos: [
        { id: 1, nombre: 'Filtro de Aceite', marca: 'Honda', precio: 35000, descripcion: 'Filtro original para motores 125-190cc', categoria: 'Motor', emoji: '🔩' },
        { id: 2, nombre: 'Pastillas de Freno', marca: 'Brembo', precio: 85000, descripcion: 'Pastillas de alto rendimiento para frenos de disco', categoria: 'Frenos', emoji: '🛑' },
        { id: 3, nombre: 'Aceite 4T 10W40', marca: 'Castrol', precio: 45000, descripcion: 'Aceite semisintético para motores 4T. 1 litro', categoria: 'Lubricantes', emoji: '🛢️' },
        { id: 4, nombre: 'Cadena 428H', marca: 'DID', precio: 120000, descripcion: 'Cadena de transmisión reforzada 130 eslabones', categoria: 'Transmisión', emoji: '⛓️' },
        { id: 5, nombre: 'Batería 12V 5Ah', marca: 'Yuasa', precio: 75000, descripcion: 'Batería sellada de mantenimiento libre', categoria: 'Eléctrico', emoji: '🔋' }
    ],
    servicios: [
        { id: 1, nombre: 'Mecánica General', descripcion: 'Revisión completa de todos los sistemas mecánicos. Diagnóstico profesional.', icono: '🔧' },
        { id: 2, nombre: 'Cambio de Aceite', descripcion: 'Cambio de aceite y filtro con productos de primera calidad. Incluye revisión de niveles.', icono: '🛢️' },
        { id: 3, nombre: 'Diagnóstico Electrónico', descripcion: 'Análisis con escáner profesional. Detección de fallas eléctricas y electrónicas.', icono: '💻' },
        { id: 4, nombre: 'Reparación de Motor', descripcion: 'Servicio especializado en reparación y reconstrucción de motores. Piezas garantizadas.', icono: '⚙️' },
        { id: 5, nombre: 'Ajuste de Frenos', descripcion: 'Revisión y calibración del sistema de frenos completo.', icono: '🛑' },
        { id: 6, nombre: 'Mantenimiento Preventivo', descripcion: 'Plan completo para extender la vida útil de tu moto y prevenir fallas.', icono: '✅' }
    ]
};

// ════════════════════════════════════════════════════
// FUNCIONES AUXILIARES
// ════════════════════════════════════════════════════

// Guardar datos en localStorage
function guardarDatos() {
    localStorage.setItem('ruta66_datos', JSON.stringify(datos));
}

// Cargar datos de localStorage
function cargarDatos() {
    const saved = localStorage.getItem('ruta66_datos');
    if (saved) {
        datos = JSON.parse(saved);
    }
}

// Autenticación
function autenticar(email, password) {
    return email === datos.admin.email && password === datos.admin.password;
}

// Verificar si es admin
function esAdmin() {
    return localStorage.getItem('ruta66_admin_token') !== null;
}

// Login
function hacerLogin(email, password) {
    if (autenticar(email, password)) {
        localStorage.setItem('ruta66_admin_token', 'token_' + Date.now());
        localStorage.setItem('ruta66_admin_email', email);
        return true;
    }
    return false;
}

// Logout
function hacerLogout() {
    localStorage.removeItem('ruta66_admin_token');
    window.location.href = '/pages/admin/login.html';
}

// Redireccionar a login si no es admin
function verificarAdmin() {
    if (!esAdmin()) {
        window.location.href = '/pages/admin/login.html';
    }
}

// Formatear moneda
function formatearMoneda(valor) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(valor);
}

// Generar ID único
function generarId() {
    return Math.max(...datos.motos.map(m => m.id), 0) + 1;
}

// Contar estadísticas
function obtenerEstadisticas() {
    return {
        totalMotos: datos.motos.length,
        motosDisponibles: datos.motos.filter(m => m.estado === 'DISPONIBLE').length,
        motosVendidas: datos.motos.filter(m => m.estado === 'VENDIDO').length,
        totalRepuestos: datos.repuestos.length,
        totalServicios: datos.servicios.length
    };
}

// Cargar datos al iniciar
cargarDatos();
