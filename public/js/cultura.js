document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll(".fade-in, .slide-up");

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.0 });

  elementos.forEach(el => observer.observe(el));
});


function abrirModal(id) {
  document.getElementById(id).style.display = 'flex';
}
function cerrarModal(id) {
  document.getElementById(id).style.display = 'none';
}
window.onclick = function(event) {
  const modals = document.querySelectorAll('.modal');
  modals.forEach(m => {
    if (event.target === m) m.style.display = 'none';
  });
}

function abrirPapa(id) {
  document.getElementById(id).style.display = "block";
}

function cerrarPapa(id) {
  document.getElementById(id).style.display = "none";
}

window.onclick = function(event) {
  const modals = document.querySelectorAll(".modal-papa");
  modals.forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
}

























function abrirModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function cerrarModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  modal.style.display = "none";
  document.body.style.overflow = "";
}

/* Cerrar al hacer clic fuera del contenido */
window.addEventListener("click", function (e) {
  document.querySelectorAll(".modal").forEach(modal => {
    if (e.target === modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  });
});

/* Cerrar con tecla ESC */
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal").forEach(modal => {
      modal.style.display = "none";
      document.body.style.overflow = "";
    });
  }
});
