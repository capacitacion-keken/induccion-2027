document.addEventListener("DOMContentLoaded", () => {
    // 1. Proteger la página
    const usuario = localStorage.getItem("usuario_actual");
    if (!usuario) {
        window.location.href = "index.html";
        return;
    }

    // 2. Verificar si tiene oportunidades (solo lectura, no descuenta)
    const registroOportunidades = JSON.parse(localStorage.getItem(`oportunidades_${CURSO_CONFIG.tipo}_${usuario}`));
    
    if (!registroOportunidades || registroOportunidades.intentos <= 0) {
        alert("No tienes oportunidades restantes para este curso.");
        window.location.href = 'dashboard.html';
        return;
    }

    // 3. Configurar el reproductor de Vimeo
    const urlVimeo = `https://player.vimeo.com/video/${CURSO_CONFIG.vimeoId}`;
    const player = new Vimeo.Player('vimeo-player', {
        url: urlVimeo,
        width: 800,
        height: 450
    });

    const btnFormulario = document.getElementById('btn-formulario');
    
    // 4. Cuando el video termina, SOLO se activa el botón
    player.on('ended', function() {
        btnFormulario.href = CURSO_CONFIG.formUrl;
        btnFormulario.classList.remove('btn-disabled');
        btnFormulario.classList.add('btn-active');
        btnFormulario.textContent = "Ir al Formulario";
    });

    // 5. ¡AQUÍ SE DESCUENTA! Justo cuando le dan clic al botón
    btnFormulario.addEventListener('click', function(e) {
        // Si el botón está deshabilitado (aún no termina el video), no hacemos nada
        if (btnFormulario.classList.contains('btn-disabled')) {
            e.preventDefault();
            return;
        }

        // Si ya está activo, descontamos la oportunidad
        let regActual = JSON.parse(localStorage.getItem(`oportunidades_${CURSO_CONFIG.tipo}_${usuario}`));
        
        if (regActual && regActual.intentos > 0) {
            regActual.intentos -= 1;
            localStorage.setItem(`oportunidades_${CURSO_CONFIG.tipo}_${usuario}`, JSON.stringify(regActual));
        }
        
        // Dejamos que el enlace continúe (abre el formulario)
    });
});
