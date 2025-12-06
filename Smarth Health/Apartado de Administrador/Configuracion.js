// =========================
// FUNCIONES GENERALES
// =========================
function logout() {
    localStorage.removeItem("adminActual");
    window.location.href = "Login.html";
}

// =========================
// DATOS DEL ADMINISTRADOR
// =========================
const formConfig = document.getElementById("formConfig");
const formPrefs = document.getElementById("formPrefs");

// Cargar datos al iniciar
document.addEventListener("DOMContentLoaded", () => {
    // Datos del admin
    const admin = JSON.parse(localStorage.getItem("adminActual")) || {
        nombre: "",
        correo: "",
        password: ""
    };

    if (formConfig) {
        document.getElementById("nombreAdmin").value = admin.nombre;
        document.getElementById("correoAdmin").value = admin.correo;
        document.getElementById("passwordAdmin").value = admin.password;
    }

    // Preferencias generales
    const prefs = JSON.parse(localStorage.getItem("prefs")) || {
        tema: "claro",
        notificaciones: "si"
    };

    if (formPrefs) {
        document.getElementById("tema").value = prefs.tema;
        document.getElementById("notificaciones").value = prefs.notificaciones;
    }
});

// =========================
// GUARDAR DATOS DEL ADMIN
// =========================
if (formConfig) {
    formConfig.addEventListener("submit", function (e) {
        e.preventDefault();

        const admin = {
            nombre: document.getElementById("nombreAdmin").value,
            correo: document.getElementById("correoAdmin").value,
            password: document.getElementById("passwordAdmin").value
        };

        localStorage.setItem("adminActual", JSON.stringify(admin));
        alert("Datos del administrador actualizados correctamente 👍");
    });
}

// =========================
// GUARDAR PREFERENCIAS
// =========================
if (formPrefs) {
    formPrefs.addEventListener("submit", function (e) {
        e.preventDefault();

        const prefs = {
            tema: document.getElementById("tema").value,
            notificaciones: document.getElementById("notificaciones").value
        };

        localStorage.setItem("prefs", JSON.stringify(prefs));
        alert("Preferencias guardadas correctamente 👍");
    });
}

// =========================
// RESET FORMULARIOS
// =========================
function resetForm() {
    const admin = JSON.parse(localStorage.getItem("adminActual")) || {};
    document.getElementById("nombreAdmin").value = admin.nombre || "";
    document.getElementById("correoAdmin").value = admin.correo || "";
    document.getElementById("passwordAdmin").value = admin.password || "";
}

function resetPrefs() {
    const prefs = JSON.parse(localStorage.getItem("prefs")) || {};
    document.getElementById("tema").value = prefs.tema || "claro";
    document.getElementById("notificaciones").value = prefs.notificaciones || "si";
}


function logout() {
    localStorage.removeItem("adminActual");
    window.location.href = "Login.html";
}


