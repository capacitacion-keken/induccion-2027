document.addEventListener("DOMContentLoaded", () => {
    // 1. Proteger la página
    const usuario = localStorage.getItem("usuario_actual");
    if (!usuario) {
        window.location.href = "index.html";
        return;
    }

    // 2. Descontar intento
    const registroOportunidades = JSON.parse(localStorage.getItem(`oportunidades_${CURSO_CONFIG.tipo}_${usuario}`));
    
    // Verificamos si tiene intentos (si no hay registro, o si ya llegó a 0)
    if (!registroOportunidades || registroOportunidades.intentos <= 0) {
        alert("No tienes oportunidades restantes para este curso.");
        window.location.href = 'dashboard.html';
        return;
    }

    // Descontamos 1 intento
    registroOportunidades.intentos -= 1;
    localStorage.setItem(`oportunidades_${CURSO_CONFIG.tipo}_${usuario}`, JSON.stringify(registroOportunidades));

    // 3. Configurar el reproductor de Vimeo
    const urlVimeo = `https://player.vimeo.com/video/${CURSO_CONFIG.vimeoId}`;
    const player = new Vimeo.Player('vimeo-player', {
        url: urlVimeo,
        width: 800,
        height: 450
    });

    // 4. Activar el botón cuando el video termine
    const btnFormulario = document.getElementById('btn-formulario');
    
    player.on('ended', function() {
        btnFormulario.href = CURSO_CONFIG.formUrl;
        btnFormulario.classList.remove('btn-disabled');
        btnFormulario.classList.add('btn-active');
        btnFormulario.textContent = "Ir al Formulario";
    });
});