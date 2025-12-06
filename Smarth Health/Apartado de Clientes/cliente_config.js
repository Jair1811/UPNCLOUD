function logout() {
    localStorage.removeItem("clienteActual");
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {

    const cliente = JSON.parse(localStorage.getItem("clienteActual"));
    const form = document.getElementById("form-config");
    const mensaje = document.getElementById("mensaje");

    if (!cliente) {
        window.location.href = "login.html";
        return;
    }

    // Cargar datos en los campos
    document.getElementById("nombre").value = cliente.nombre;
    document.getElementById("apellidos").value = cliente.apellidos;
    document.getElementById("dni").value = cliente.dni;
    document.getElementById("telefono").value = cliente.telefono;
    document.getElementById("correo").value = cliente.correo;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

        const actualizado = {
            ...cliente,
            nombre: document.getElementById("nombre").value,
            apellidos: document.getElementById("apellidos").value,
            dni: document.getElementById("dni").value,
            telefono: document.getElementById("telefono").value,
            password: document.getElementById("password").value || cliente.password
        };

        // Reemplazar en la lista de pacientes
        pacientes = pacientes.map(p =>
            p.correo === cliente.correo ? actualizado : p
        );

        // Guardar
        localStorage.setItem("pacientes", JSON.stringify(pacientes));
        localStorage.setItem("clienteActual", JSON.stringify(actualizado));

        mensaje.style.color = "green";
        mensaje.textContent = "Cambios guardados correctamente.";
    });
});
