// Importa Firebase desde tu archivo de configuración
import { auth } from "../Firebase/firebaseConfig.js";
import { createUserWithEmailAndPassword, sendEmailVerification } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const form = document.getElementById("form-registro");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const cliente = {
        nombre: document.getElementById("nombre").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        password: document.getElementById("password").value
    };

    // --- 1️⃣ Verificar duplicados en localStorage ---
    let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
    if (pacientes.some(p => p.correo === cliente.correo)) {
        mensaje.style.display = "block";
        mensaje.style.color = "#e74c3c";
        mensaje.textContent = "Este correo ya está registrado.";
        return;
    }

    // --- 2️⃣ Crear usuario en Firebase ---
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, cliente.correo, cliente.password);
        await sendEmailVerification(userCredential.user);

        // --- 3️⃣ Guardar en localStorage para compatibilidad ---
        pacientes.push(cliente);
        localStorage.setItem("pacientes", JSON.stringify(pacientes));

        mensaje.style.display = "block";
        mensaje.style.color = "green";
        mensaje.textContent = "Registro exitoso. Revisa tu correo para verificar la cuenta.";

        // Guardar usuario logueado temporalmente
        localStorage.setItem("clienteActual", JSON.stringify({ correo: cliente.correo }));

        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);

    } catch (err) {
        mensaje.style.display = "block";
        mensaje.style.color = "#e74c3c";
        mensaje.textContent = "Error en Firebase: " + err.message;
    }
});
