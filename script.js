const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("p");
document.querySelectorAll(".work-card").forEach(card => {
  card.addEventListener("click", () => {
    lightboxImg.src = card.dataset.image;
    lightboxImg.alt = card.dataset.title;
    lightboxTitle.textContent = card.dataset.title;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !lightbox.hidden) closeLightbox(); });


// Static-hosting-friendly contact form: compose a WhatsApp message.
const contactForm = document.getElementById("whatsapp-contact");
contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const message = `Hello Ayesha, my name is ${data.get("name")}.\nEmail: ${data.get("email")}\nProject details: ${data.get("message")}`;
  const url = `https://wa.me/8801783966511?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});
