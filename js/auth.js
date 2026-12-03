const PASSWORD_ESTATICA = "KEKEN2027"; 
const regexCURP = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;

document.addEventListener("DOMContentLoaded", () => {
    const formRegistro = document.getElementById("form-registro");
    const formLogin = document.getElementById("form-login");

    if (formRegistro) {
        formRegistro.addEventListener("submit", (e) => {
            e.preventDefault();
            const curp = document.getElementById("curp").value.toUpperCase().trim();
            const password = document.getElementById("password").value;
            const mensaje = document.getElementById("mensaje");

            if (!regexCURP.test(curp)) {
                mensaje.className = "mensaje-error";
                mensaje.textContent = "❌ CURP inválida. Verifica el formato (18 caracteres).";
                return;
            }

            if (password !== PASSWORD_ESTATICA) {
                mensaje.className = "mensaje-error";
                mensaje.textContent = "❌ Contraseña incorrecta. Contacta al administrador.";
                return;
            }

            if (localStorage.getItem(`curp_${curp}`)) {
                mensaje.className = "mensaje-error";
                mensaje.innerHTML = '⚠️ Esta CURP ya está registrada. <br><a href="login.html" style="color: #6B1D2F;">Ir a Iniciar Sesión</a>';
                return;
            }

            // Guardar registro en la "base de datos" local
            localStorage.setItem(`curp_${curp}`, "registrado");
            
            // Auto-login: Guardamos la sesión activa
            localStorage.setItem("usuario_actual", curp);

            mensaje.className = "mensaje-exito";
            mensaje.textContent = "✅ ¡CURP registrada con éxito! Entrando a la plataforma...";
            
            // Redirigir directo al dashboard
            setTimeout(() => window.location.href = "dashboard.html", 1500);
        });
    }

    if (formLogin) {
        formLogin.addEventListener("submit", (e) => {
            e.preventDefault();
            const curp = document.getElementById("curp").value.toUpperCase().trim();
            const password = document.getElementById("password").value;
            const mensaje = document.getElementById("mensaje");

            if (!regexCURP.test(curp)) {
                mensaje.className = "mensaje-error";
                mensaje.textContent = "❌ CURP inválida. Verifica el formato.";
                return;
            }

            if (password !== PASSWORD_ESTATICA) {
                mensaje.className = "mensaje-error";
                mensaje.textContent = "❌ Contraseña incorrecta.";
                return;
            }

            if (!localStorage.getItem(`curp_${curp}`)) {
                mensaje.className = "mensaje-error";
                mensaje.innerHTML = '⚠️ Esta CURP no está registrada. <br><a href="registro.html" style="color: #6B1D2F;">Ir a Registrarme</a>';
                return;
            }

            localStorage.setItem("usuario_actual", curp);
            window.location.href = "dashboard.html";
        });
    }
});
