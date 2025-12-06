function logout() {
    localStorage.removeItem("adminActual");
    window.location.href = "Login.html";
}

document.addEventListener("DOMContentLoaded", () => {

    // Obtener datos desde localStorage
    const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
    const citas = JSON.parse(localStorage.getItem("citas")) || [];
    const reportes = JSON.parse(localStorage.getItem("reportes")) || [];

    // 1. Total de pacientes
    document.getElementById("pacientes-total").textContent = pacientes.length;

    // 2. Citas del día
    const hoy = new Date().toISOString().split("T")[0];

    const citasHoy = citas.filter(c => c.fecha === hoy);
    document.getElementById("citas-hoy").textContent = citasHoy.length;

    // 3. Alertas (por ahora: citas pasadas sin reporte)
    const alertas = citas.filter(c => {
        const fechaCita = new Date(c.fecha);
        const hoyFecha = new Date(hoy);
        return fechaCita < hoyFecha; 
    });

    document.getElementById("alertas-total").textContent = alertas.length;

});


// Función para actualizar panel general
function actualizarPanelGeneral() {
    const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
    const citas = JSON.parse(localStorage.getItem("citas")) || [];

    // Total de pacientes
    document.getElementById("pacientes-total").textContent = pacientes.length;

    // Citas del día
    const hoy = new Date().toISOString().split("T")[0];
    const citasHoy = citas.filter(c => c.fecha === hoy);
    document.getElementById("citas-hoy").textContent = citasHoy.length;

    // Alertas: citas pasadas sin reporte
    const alertas = citas.filter(c => new Date(c.fecha) < new Date(hoy));
    document.getElementById("alertas-total").textContent = alertas.length;
}

// Actualizar al cargar
document.addEventListener("DOMContentLoaded", () => {
    actualizarPanelGeneral();
    aplicarTema(); // si quieres que también aplique el tema aquí
});

// Actualizar cada 3 segundos
setInterval(actualizarPanelGeneral, 3000);

