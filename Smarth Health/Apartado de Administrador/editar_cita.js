const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

let citas = JSON.parse(localStorage.getItem("citas")) || [];
let cita = citas.find(c => c.id === id);

/* Cargar pacientes en el select */
function cargarPacientesSelect() {
    const selectPacientes = document.getElementById("paciente");
    if (!selectPacientes) return;

    const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

    selectPacientes.innerHTML = `<option value="">Seleccione un paciente</option>`;

    pacientes.forEach(p => {
        const nombreCompleto = `${p.nombre} ${p.apellidos}`;

        const opt = document.createElement("option");
        opt.value = nombreCompleto;
        opt.textContent = nombreCompleto;
        selectPacientes.appendChild(opt);
    });
}

document.addEventListener("DOMContentLoaded", cargarPacientesSelect);

/* Cargar datos de la cita */
document.getElementById("paciente").value = cita.paciente;
document.getElementById("medico").value = cita.medico;
document.getElementById("fecha").value = cita.fecha;
document.getElementById("hora").value = cita.hora;
document.getElementById("motivo").value = cita.motivo;

/* Guardar la edición */
document.getElementById("formEditar").addEventListener("submit", e => {
    e.preventDefault();

    cita.paciente = document.getElementById("paciente").value;
    cita.medico = document.getElementById("medico").value;
    cita.fecha = document.getElementById("fecha").value;
    cita.hora = document.getElementById("hora").value;
    cita.motivo = document.getElementById("motivo").value;

    localStorage.setItem("citas", JSON.stringify(citas));

    alert("Cita actualizada correctamente");
    window.location.href = "Citas.html";
});
