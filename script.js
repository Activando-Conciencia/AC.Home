
// =========================================
// ACTIVANDO CONCIENCIA
// Funcionalidad del sitio web
// =========================================


// Sección de Contacto / Formulario

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm) {

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (formFeedback) {
      formFeedback.textContent =
        "El formulario estará disponible próximamente.";
    }

  });

}


// =========================================
// Próximas funcionalidades
// =========================================

// Conectar el formulario a un servicio de envío.

// Incorporar nuevos videos y actividades.

// Agregar funciones interactivas según
// las necesidades de Activando Conciencia.
