// ════════════════════════════════════════════════════
// CONTACTO
// ════════════════════════════════════════════════════

function handleContactForm(event) {
    event.preventDefault();

    const nombre = document.querySelector('input[name="nombre"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const telefono = document.querySelector('input[name="telefono"]').value;
    const mensaje = document.querySelector('textarea[name="mensaje"]').value;

    // Crear mensaje para WhatsApp
    const textoWhatsApp = `Nuevo mensaje desde el formulario:
Nombre: ${nombre}
Email: ${email}
Teléfono: ${telefono}
Mensaje: ${mensaje}`;

    // Abrir WhatsApp
    const url = `https://wa.me/573001234567?text=${encodeURIComponent(textoWhatsApp)}`;
    window.open(url, '_blank');

    // Limpiar formulario
    document.getElementById('contactForm').reset();
    alert('Mensaje enviado a WhatsApp. Pronto nos pondremos en contacto.');
}
