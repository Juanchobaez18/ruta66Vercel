// ════════════════════════════════════════════════════
// ADMIN - AUTENTICACIÓN
// ════════════════════════════════════════════════════

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Si ya es admin, redirigir al dashboard
    if (esAdmin()) {
        window.location.href = 'dashboard.html';
        return;
    }

    // Setup del formulario
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const messageDiv = document.getElementById('loginMessage');

    console.log('Intentando login con:', email, password);
    console.log('Credenciales esperadas:', datos.admin.email, datos.admin.password);

    if (email === datos.admin.email && password === datos.admin.password) {
        messageDiv.className = 'message success';
        messageDiv.textContent = '✓ Inicio de sesión exitoso. Redirigiendo...';
        
        hacerLogin(email, password);
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        messageDiv.className = 'message error';
        messageDiv.textContent = '✗ Credenciales incorrectas. Intenta de nuevo.';
        console.log('Login fallido');
    }
}
