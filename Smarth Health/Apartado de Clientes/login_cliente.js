// ---------------- IMPORTS -----------------
import { auth } from "../Firebase/firebaseConfig.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// ---------------- VARIABLES -----------------
const form = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje");

let codigo2FA = null;
let usuarioActual = null;

// ---------------- LOGIN -----------------
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value.trim();

    // 1️⃣ Primero verificamos en localStorage
    const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
    let usuario = pacientes.find(p => p.correo === correo && p.password === password);

    // 2️⃣ Si no existe, intentamos con Firebase
    if (!usuario) {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, correo, password);

            // Verificamos si el email está confirmado
            if (!userCredential.user.emailVerified) {
                mensaje.style.display = "block";
                mensaje.style.color = "#e74c3c";
                mensaje.textContent = "Debes verificar tu correo antes de iniciar sesión.";
                return;
            }

            usuario = { correo }; // Guardamos solo el correo por compatibilidad
        } catch (err) {
            mensaje.style.display = "block";
            mensaje.style.color = "#e74c3c";
            mensaje.textContent = "Correo o contraseña incorrectos.";
            return;
        }
    }

    // Guardamos usuario actual para 2FA
    usuarioActual = usuario;

    // Iniciar segunda fase 2FA
    iniciar2FA();
});

// ---------------- 2FA SIMULADO -----------------
function iniciar2FA() {
    codigo2FA = Math.floor(100000 + Math.random() * 900000).toString();
    console.log("Código 2FA generado:", codigo2FA);

    window.htmlLoginOriginal = document.querySelector(".card").innerHTML;

    document.querySelector(".card").innerHTML = `
        <h2 class="title">Verificación 2FA</h2>
        <p class="subtitle">Ingresa el código enviado</p>

        <form id="form-2fa">
            <label>Código de verificación</label>
            <input type="number" id="codigo2fa" required>

            <button type="submit" class="btn-login">Verificar</button>
            <button type="button" class="btn-login" id="btn-volver-2fa">Volver</button>

            <p id="mensaje2FA" class="mensaje"></p>
        </form>
    `;

    document.getElementById("btn-volver-2fa").addEventListener("click", () => {
        document.querySelector(".card").innerHTML = window.htmlLoginOriginal;
        location.reload();
    });
}

// ---------------- VERIFICAR CÓDIGO 2FA -----------------
document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "form-2fa") {
        e.preventDefault();

        const codigoIngresado = document.getElementById("codigo2fa").value.trim();
        const msg = document.getElementById("mensaje2FA");

        if (codigoIngresado === codigo2FA) {
            msg.style.color = "green";
            msg.textContent = "Código correcto. Accediendo...";

            // Guardar usuario logueado
            localStorage.setItem("clienteActual", JSON.stringify(usuarioActual));

            setTimeout(() => {
                window.location.href = "inicio_cliente.html";
            }, 1500);
        } else {
            msg.style.color = "red";
            msg.textContent = "Código incorrecto";
        }
    }
});
