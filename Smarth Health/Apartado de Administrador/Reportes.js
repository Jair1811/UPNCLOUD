document.addEventListener("DOMContentLoaded", () => {
    const pacienteSelect = document.getElementById("pacienteSelect");
    const tabla = document.getElementById("tablaReportes").querySelector("tbody");

    const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
    const citas = JSON.parse(localStorage.getItem("citas")) || [];

    // Cargar pacientes en el select
    pacientes.forEach(p => {
        const opt = document.createElement("option");
        opt.value = `${p.nombre} ${p.apellidos}`;
        opt.textContent = `${p.nombre} ${p.apellidos}`;
        pacienteSelect.appendChild(opt);
    });

    // Función para cargar tabla
    function cargarTabla(filtro = "") {
        tabla.innerHTML = "";

        let citasFiltradas = citas;
        if (filtro) {
            citasFiltradas = citas.filter(c => c.paciente === filtro);
        }

        if (citasFiltradas.length === 0) {
            tabla.innerHTML = `<tr><td colspan="6" style="text-align:center;">No hay citas registradas</td></tr>`;
            return;
        }

        citasFiltradas.forEach(c => {
            const pacienteData = pacientes.find(p => `${p.nombre} ${p.apellidos}` === c.paciente) || {};
            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${c.paciente}</td>
                <td>${pacienteData.dni || ""}</td>
                <td>${c.fecha}</td>
                <td>${c.medico}</td>
                <td>${c.motivo}</td>
                <td>
                <button class="btn-reporte" onclick="generarReporte('${c.paciente}', '${c.fecha}', '${c.medico}', '${c.motivo}')">
                    Generar Reporte
                </button>
                </td>
                `;

            tabla.appendChild(fila);
        });
    }

    // Inicial
    cargarTabla();

    // Filtrado por select
    pacienteSelect.addEventListener("change", () => {
        cargarTabla(pacienteSelect.value);
    });
    
});

function logout() {
    localStorage.removeItem("adminActual");
    window.location.href = "Login.html";
}


function generarReporte(pacienteNombre, fecha, medico, motivo) {

    const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

    // Buscar correo del paciente
    const pacienteData = pacientes.find(p => `${p.nombre} ${p.apellidos}` === pacienteNombre);

    if (!pacienteData) {
        alert("Error: No se encontró al paciente.");
        return;
    }

    const reportes = JSON.parse(localStorage.getItem("reportes")) || [];

    const nuevoReporte = {
        correoPaciente: pacienteData.correo,   // Link con el cliente
        titulo: `Reporte médico de ${medico}`,
        fecha: fecha,
        descripcion: motivo
    };

    reportes.push(nuevoReporte);
    localStorage.setItem("reportes", JSON.stringify(reportes));

    alert("Reporte generado y enviado al paciente correctamente ✔️");
}


