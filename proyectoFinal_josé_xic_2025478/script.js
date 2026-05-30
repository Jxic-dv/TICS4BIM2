// Esperar a que todo el HTML se cargue antes de ejecutar el script
document.addEventListener("DOMContentLoaded", () => {
    
    // -----------------------------------------------------
    // 1. Efecto de cambio de color y texto (DOM + Alert)
    // -----------------------------------------------------
    const btnAccion = document.getElementById("btn-accion");
    const cajaInteractiva = document.getElementById("caja-interactiva");
    const textoInteractivo = document.getElementById("texto-interactivo");

    // Validamos que los elementos existan (ya que este script corre en las 3 páginas)
    if (btnAccion && cajaInteractiva && textoInteractivo) {
        btnAccion.addEventListener("click", () => {
            // Modificación del DOM
            cajaInteractiva.style.backgroundColor = "#27ae60"; // Cambia a verde
            cajaInteractiva.style.color = "white";
            cajaInteractiva.style.borderColor = "#2ecc71";
            textoInteractivo.textContent = "¡Increíble! Has modificado el texto y el color usando JavaScript.";
            
            // Mensaje de alerta
            alert("¡Interactividad ejecutada con éxito!");
        });
    }

    // -----------------------------------------------------
    // 2. Validación del Formulario de Contacto
    // -----------------------------------------------------
    const formulario = document.getElementById("formulario-contacto");
    const mensajeFormulario = document.getElementById("mensaje-formulario");

    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            // Prevenir que la página se recargue al enviar
            evento.preventDefault();

            // Obtener valores de los inputs
            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();

            // Lógica de validación
            if (nombre === "" || email === "") {
                // Si hay campos vacíos
                mensajeFormulario.style.color = "#c0392b"; // Rojo
                mensajeFormulario.textContent = "Error: Por favor, completa todos los campos.";
            } else if (!email.includes("@") || !email.includes(".")) {
                // Si el correo no parece válido
                mensajeFormulario.style.color = "#c0392b"; // Rojo
                mensajeFormulario.textContent = "Error: Por favor, ingresa un correo electrónico válido.";
            } else {
                // Si todo está correcto
                mensajeFormulario.style.color = "#27ae60"; // Verde
                mensajeFormulario.textContent = `¡Gracias por tu mensaje, ${nombre}! Nos pondremos en contacto pronto.`;
                
                // Opcional: Limpiar el formulario
                formulario.reset();
            }
        });
    }

});