/* =========================================================
   FUNCIONES GENERALES
========================================================= */

function getCitas() {
    return JSON.parse(localStorage.getItem("citas")) || [];
}

function saveCitas(citas) {
    localStorage.setItem("citas", JSON.stringify(citas));
}


/* =========================================================
   CARGAR PACIENTES EN EL SELECT
========================================================= */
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




/* =========================================================
   FORMULARIO - registrar_cita.html
========================================================= */
const form = document.getElementById("formCita");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const paciente = document.getElementById("paciente").value;
        const medico = document.getElementById("medico").value;
        const fecha = document.getElementById("fecha").value;
        const hora = document.getElementById("hora").value;
        const motivo = document.getElementById("motivo").value;

        if (!paciente) {
            alert("Debe seleccionar un paciente.");
            return;
        }

        const nuevaCita = {
            id: Date.now(),
            paciente,
            medico,
            fecha,
            hora,
            motivo
        };

        const citas = getCitas();
        citas.push(nuevaCita);
        saveCitas(citas);

        alert("Cita registrada correctamente");
        window.location.href = "Citas.html";
    });
}



/* =========================================================
   TABLA - citas.html
========================================================= */
const tabla = document.getElementById("citasTable");
const buscador = document.getElementById("buscar");

if (tabla) {
    cargarTabla();

    function cargarTabla(filtro = "") {
        const citas = getCitas();
        tabla.innerHTML = "";

        const filtradas = citas.filter(c =>
    (c.paciente || "").toLowerCase().includes(filtro.toLowerCase())
);


        if (filtradas.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;padding:15px;">
                        No hay citas registradas
                    </td>
                </tr>
            `;
            return;
        }

        filtradas.forEach(cita => {
            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${cita.paciente}</td>
                <td>${cita.fecha}</td>
                <td>${cita.hora}</td>
                <td>${cita.motivo}</td>

                <td>
                    <button class="btn-editar" onclick="editarCita(${cita.id})">Editar</button>
                    <button class="btn-eliminar" onclick="eliminarCita(${cita.id})">Eliminar</button>
                </td>
            `;
            tabla.appendChild(fila);
        });
    }
}


/* =========================================================
   ELIMINAR CITA
========================================================= */
function eliminarCita(id) {
    const citas = getCitas();
    const nuevas = citas.filter(c => c.id !== id);

    saveCitas(nuevas);
    location.reload();
}


/* =========================================================
   BUSCADOR
========================================================= */
if (buscador) {
    buscador.addEventListener("input", function () {
        cargarTabla(this.value);
    });
}


/* =========================================================
   EDITAR
========================================================= */
function editarCita(id) {
    window.location.href = `editar_cita.html?id=${id}`;
}


function logout() {
    localStorage.removeItem("adminActual");
    window.location.href = "Login.html";
}
