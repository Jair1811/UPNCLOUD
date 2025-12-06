// Verificar usuario logueado
const clienteActual = JSON.parse(localStorage.getItem("clienteActual"));
if (!clienteActual) {
    window.location.href = "login.html";
}

// Función de cerrar sesión
function logout() {
    localStorage.removeItem("clienteActual");
    window.location.href = "login.html";
}

// Manejo del formulario de cita
const formCita = document.getElementById("form-cita");
const mensajeCita = document.getElementById("mensaje-cita");

formCita.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaCita = {
        id: Date.now(), // 👈 necesario para eliminar/editar en admin
        paciente: clienteActual.nombre + " " + clienteActual.apellidos, // 👈 coincide con Admin
        medico: document.getElementById("medico").value,
        fecha: document.getElementById("fecha").value,
        hora: document.getElementById("hora").value,
        motivo: "Solicitud del paciente", // 👈 admin lo necesita
        correo: clienteActual.correo // (dato extra opcional)
    };

    let citas = JSON.parse(localStorage.getItem("citas")) || [];
    citas.push(nuevaCita);
    localStorage.setItem("citas", JSON.stringify(citas));

    mensajeCita.style.color = "green";
    mensajeCita.textContent = "Cita agendada correctamente.";
    formCita.reset();
});

