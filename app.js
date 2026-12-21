
const WHATSAPP = "5359072042";

document.addEventListener("DOMContentLoaded", () => {
  // Año automático del pie de página
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Botones de contacto por WhatsApp
  document.querySelectorAll("[data-whatsapp]").forEach(button => {
    button.addEventListener("click", () => {
      const message = encodeURIComponent(
        "Hola, quiero información sobre las recargas de MELY-DIAMOND."
      );

      window.open(
        `https://wa.me/${WHATSAPP}?text=${message}`,
        "_blank"
      );
    });
  });

  // Cambiar entre tema oscuro y claro
  document.querySelectorAll("[data-theme-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
    });
  });

  // Mensaje de bienvenida
  console.log("MELY-DIAMOND está funcionando 💜");
});
