document.addEventListener("DOMContentLoaded", () => {

    const tabla = document.getElementById("lista-pacientes");
    const buscarInput = document.getElementById("buscar");

    let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

    function mostrarPacientes(lista) {
        tabla.innerHTML = "";

        if (lista.length === 0) {
            tabla.innerHTML = `<tr><td colspan="5">No se encontraron pacientes</td></tr>`;
            return;
        }

        lista.forEach(p => {
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${p.nombre} ${p.apellidos}</td>
                <td>${p.dni}</td>
                <td>${p.correo}</td>
                <td>${p.telefono}</td>
                <td>
                    <button class="btn-ver" onclick="verPaciente('${p.correo}')">Ver</button>
                    <button class="btn-eliminar" onclick="eliminarPaciente('${p.correo}')">Eliminar</button>
                </td>
            `;

            tabla.appendChild(fila);
        });
    }

    mostrarPacientes(pacientes);

    // Buscador dinámico
    buscarInput.addEventListener("input", () => {
        const text = buscarInput.value.toLowerCase();

        const filtrados = pacientes.filter(p =>
            p.nombre.toLowerCase().includes(text) ||
            p.apellidos.toLowerCase().includes(text) ||
            p.correo.toLowerCase().includes(text)
        );

        mostrarPacientes(filtrados);
    });
});

// Ver paciente → guarda el correo y redirige
function verPaciente(correo) {
    localStorage.setItem("pacienteSeleccionado", correo);
    window.location.href = "detalle_paciente.html";
}

// Eliminar paciente
function eliminarPaciente(correo) {
    if (!confirm("¿Seguro que deseas eliminar este paciente?")) return;

    let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
    pacientes = pacientes.filter(p => p.correo !== correo);

    localStorage.setItem("pacientes", JSON.stringify(pacientes));

    location.reload();
}


//Logout
function logout() {
    localStorage.removeItem("adminActual");
    window.location.href = "Login.html";
}
