// Troque pelo número da barbearia, com DDI e DDD. Exemplo: 5511999999999
const WHATSAPP_NUMBER = "5598999999999";

const whatsappLink = document.querySelector("#whatsapp-link");
const message = encodeURIComponent("Olá! Gostaria de agendar um horário na barbearia.");
whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

document.querySelector("#year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
