// ════════════════════════════════════════════════════
// MAIN - HOME PAGE
// ════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    // Animador de contadores
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarContador(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });

    counters.forEach(counter => observer.observe(counter));
});

function animarContador(elemento) {
    const target = parseInt(elemento.dataset.target);
    const duracion = 2000; // 2 segundos
    const inicio = Date.now();
    
    function actualizar() {
        const elapsed = Date.now() - inicio;
        const progress = Math.min(elapsed / duracion, 1);
        const valor = Math.floor(target * progress);
        
        elemento.textContent = valor;
        
        if (progress < 1) {
            requestAnimationFrame(actualizar);
        }
    }
    
    actualizar();
}
