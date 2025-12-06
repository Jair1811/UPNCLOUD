// -------------------- LOGIN ADMIN SIMULADO --------------------

// Credenciales simuladas
const userData = {
    email: "admin@smarthealth.com",
    password: "admin123"
};

let codigo2FA = null;
let adminActual = null;

// Guardamos el login original para poder restaurarlo después
let htmlLoginOriginal = null;

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const errorBox = document.getElementById("error-message");

        if (email === userData.email && password === userData.password) {
            adminActual = { email: email };

            // Lanzar verificación 2FA
            iniciar2FA();
        } else {
            errorBox.textContent = "Correo o contraseña incorrectos.";
            errorBox.style.display = "block";
        }
    });
});


// -------------------- FASE 2: AUTENTICACIÓN 2FA --------------------

function iniciar2FA() {
    // Generar código aleatorio de 6 dígitos
    codigo2FA = Math.floor(100000 + Math.random() * 900000).toString();

    console.log("Código 2FA (Admin):", codigo2FA);

    // Guardamos el HTML original antes de reemplazarlo
    const card = document.querySelector(".login-card");
    htmlLoginOriginal = card.innerHTML;

    // Reemplazar con formulario de verificación
    card.innerHTML = `
        <h2 class="title">Verificación 2FA</h2>
        <p class="subtitle">Ingresa el código enviado</p>

        <form id="form-2fa-admin">
            <label>Código de verificación</label>
            <input type="number" id="codigo2fa-admin" required>

            <button type="submit" class="btn-login">Verificar</button>
            <button type="button" class="btn-login" id="btn-volver-admin">Volver</button>

            <p id="mensaje2FAadmin" class="mensaje" style="margin-top:10px;"></p>
        </form>
    `;

    // Evento para regresar al login original
    document.getElementById("btn-volver-admin").addEventListener("click", function () {
        card.innerHTML = htmlLoginOriginal;
        location.reload(); // Para reinstalar eventos del login
    });
}


// -------------------- VERIFICAR CÓDIGO 2FA --------------------

document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "form-2fa-admin") {
        e.preventDefault();

        const inputCodigo = document.getElementById("codigo2fa-admin").value.trim();
        const msg = document.getElementById("mensaje2FAadmin");

        if (inputCodigo === codigo2FA) {
            msg.style.color = "green";
            msg.textContent = "Código correcto, accediendo...";

            // Guardar sesión
            localStorage.setItem("user", adminActual.email);

            setTimeout(() => {
                window.location.href = "Inicio.html";
            }, 1500);

        } else {
            msg.style.color = "red";
            msg.textContent = "Código incorrecto.";
        }
    }
});
