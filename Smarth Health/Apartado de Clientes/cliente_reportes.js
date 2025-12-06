function logout() {
    localStorage.removeItem("clienteActual");
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {

    const cliente = JSON.parse(localStorage.getItem("clienteActual"));
    const lista = document.getElementById("lista-reportes");
    const mensaje = document.getElementById("mensaje");

    if (!cliente) {
        window.location.href = "login.html";
        return;
    }

    // Obtener reportes del LocalStorage
    let reportes = JSON.parse(localStorage.getItem("reportes")) || [];

    // Filtrar solo reportes del cliente actual
    reportes = reportes.filter(r => r.correoPaciente === cliente.correo);

    if (reportes.length === 0) {
        mensaje.textContent = "Aún no tienes reportes médicos registrados.";
        return;
    }

    reportes.forEach(rep => {
        const card = document.createElement("div");
        card.classList.add("reporte-card");

        card.innerHTML = `
            <h3>${rep.titulo}</h3>
            <p><strong>Fecha:</strong> ${rep.fecha}</p>
            <p><strong>Descripción:</strong> ${rep.descripcion}</p>
        `;

        lista.appendChild(card);
    });

});
