/* ==========================================================================
   SOUL EXPERIENCE — CONFIGURACIÓN Y COMPORTAMIENTO
   EDITABLE: cambia aquí teléfono, dirección, horarios y texto de WhatsApp.
   El número de WhatsApp debe ir en formato internacional, solo dígitos.
   ========================================================================== */
const CONFIG = {
  whatsapp: "573203678524",
  phone: "+573203678524",
  address: "Cra. 44a #22-19, Barrio Quinta Paredes, Teusaquillo, Bogotá",
  whatsappMessage: "Hola, Soul Experience. Quisiera conocer más sobre el café y sus experiencias."
};

// Mantiene todos los enlaces de contacto sincronizados con CONFIG.
const whatsappUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  // Los enlaces que ya tienen un mensaje específico conservan su propio texto.
  if (!link.href.includes("?text=")) link.href = whatsappUrl;
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
