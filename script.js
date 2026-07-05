// TYPEWRITER
const roles = [
  "Full Stack Developer",
  "React Developer",
  "Node.js Developer",
  "Web Designer",
];
let roleIdx = 0,
  charIdx = 0,
  deleting = false;
function typeWrite() {
  const el = document.getElementById("typedRole");
  const current = roles[roleIdx];
  if (!deleting) {
    el.textContent = current.slice(0, charIdx++);
    if (charIdx > current.length) {
      deleting = true;
      setTimeout(typeWrite, 1800);
      return;
    }
  } else {
    el.textContent = current.slice(0, charIdx--);
    if (charIdx < 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      charIdx = 0;
    }
  }
  setTimeout(typeWrite, deleting ? 60 : 110);
}
typeWrite();

// FADE IN
const faders = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.1 },
);
faders.forEach((f) => observer.observe(f));

// BACK TO TOP
window.addEventListener("scroll", () => {
  const btn = document.getElementById("backTop");
  if (window.scrollY > 400) btn.classList.add("visible");
  else btn.classList.remove("visible");
});

// MOBILE MENU
function toggleMenu() {
  const m = document.getElementById("mobileMenu");
  m.style.display = m.style.display === "flex" ? "none" : "flex";
}

// MODAL
function openModal(id) {
  document.getElementById("modal-" + id).classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "";
}
function closeModalOutside(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    document.querySelectorAll(".modal-overlay.active").forEach((m) => {
      m.classList.remove("active");
      document.body.style.overflow = "";
    });
});

// FORM
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector(".btn-send");
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = "#22c55e";
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = "";
    e.target.reset();
  }, 3000);
}
