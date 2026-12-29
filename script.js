
// =====================================
// JAVASCRIPT - I.E. UROS CHULLUNI
// =====================================

// Esperar a que cargue la página
document.addEventListener("DOMContentLoaded", function () {

    // Seleccionar el formulario
    const formulario = document.querySelector("form");

    // Comprobar que exista
    if (!formulario) return;

    // Detectar cuando se envía el formulario
    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        // Obtener los datos
        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        // Validar los campos
        if (nombre === "" || correo === "" || mensaje === "") {
            alert("Por favor, completa todos los campos.");
            return;
        }

        // Validar el correo electrónico
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoCorreo.test(correo)) {
            alert("Por favor, ingresa un correo electrónico válido.");
            return;
        }

        // Mostrar confirmación
        alert(
            "¡Gracias por comunicarte con nosotros, " +
            nombre +
            "!\n\nTu mensaje ha sido registrado en esta demostración."
        );

        // Limpiar el formulario
        formulario.reset();

    });

});
