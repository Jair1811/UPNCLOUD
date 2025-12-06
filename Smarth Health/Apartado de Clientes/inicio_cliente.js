// Obtener el cliente actualmente logueado
const clienteActual = JSON.parse(localStorage.getItem("clienteActual"));

// Si no hay cliente logueado, redirigir al login
if (!clienteActual) {
    window.location.href = "login.html";
}

// Mostrar nombre en bienvenida
const tituloBienvenida = document.getElementById("titulo-bienvenida");
tituloBienvenida.textContent = `Bienvenido, ${clienteActual.nombre}`;

// Mostrar info del cliente
const infoCliente = document.getElementById("info-cliente");
infoCliente.innerHTML = `
    Nombre: ${clienteActual.nombre} ${clienteActual.apellidos}<br>
    DNI: ${clienteActual.dni}<br>
    Teléfono: ${clienteActual.telefono}<br>
    Correo: ${clienteActual.correo}
`;

// Simular próxima cita (puedes conectarlo a localStorage de citas más adelante)
const proximaCita = document.getElementById("proxima-cita");
const citas = JSON.parse(localStorage.getItem("citas")) || [];
const citaCliente = citas.find(c => c.correo === clienteActual.correo);

if (citaCliente) {
    proximaCita.textContent = `${citaCliente.fecha} - ${citaCliente.hora} con ${citaCliente.medico}`;
} else {
    proximaCita.textContent = "No tienes citas programadas.";
}

// Función de cierre de sesión
function logout() {
    localStorage.removeItem("clienteActual");
    window.location.href = "login.html";
}
