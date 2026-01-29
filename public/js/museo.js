const elementos = document.querySelectorAll('.fade-in, .bloque, .mapa-final');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.25 });

elementos.forEach(el => observer.observe(el));
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar-louvre');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
  if (currentScroll > lastScrollTop && currentScroll > 120) {
    navbar.style.top = '-80px';
  } else {
    navbar.style.top = '0';
  }
  lastScrollTop = Math.max(currentScroll, 0);
});

const parallaxImages = document.querySelectorAll('.bloque-img img');
function actualizarParallax() {
  parallaxImages.forEach(img => {
    const rect = img.getBoundingClientRect();
    const offset = rect.top / window.innerHeight;
    img.style.transform = `translateY(${offset * 40}px) scale(1.05)`;
  });
}
window.addEventListener('scroll', actualizarParallax);


const carousel = document.getElementById("carousel");
let index = 2;

const titulos = [
    "Portal de Ingreso",
    "Gruta Virgen de la Papa",
    "Plazoleta Temática",
    "Qoni Wasi – Casas Calientes",
    "Construcción y Paisaje"
];

const textos = [
    "El portal representa la entrada simbólica del Museo Vivo.",
    "Espacio espiritual y cultural dedicado a la Mama Papa.",
    "Diseño inspirado en la forma de la planta de la papa nativa.",
    "Viviendas ecológicas de alta eficiencia térmica.",
    "Capturas del proceso de construcción y paisajes de Pazos."
];
const cardWidth = 360; 



function updateCarousel() {
    const items = document.querySelectorAll(".item");
    items.forEach((item, i) => {
        item.classList.remove("active", "side");
        if (i === index) {
            item.classList.add("active");
        } else if (i === index - 1 || i === index + 1) {
            item.classList.add("side");
        }
    });
    carousel.style.transform = `translateX(calc(50% - ${index * cardWidth}px))`;
}

document.querySelectorAll(".item").forEach(item => {
    item.addEventListener("click", () => {
        index = Number(item.dataset.index);
        updateCarousel();
    });
});

function abrirModal(i) {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-titulo").innerText = titulos[i];
    document.getElementById("modal-img").src = `img/museo/img${i+1}.jpg`;
    document.getElementById("modal-texto").innerText = textos[i];
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

function moverDerecha() {
    const items = document.querySelectorAll(".item");
    index = (index + 1) % items.length;
    updateCarousel();
}

function moverIzquierda() {
    const items = document.querySelectorAll(".item");
    index = (index - 1 + items.length) % items.length;
    updateCarousel();
}

let startX = 0;

carousel.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

carousel.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const distance = endX - startX;

    if (Math.abs(distance) > 50) {
        if (distance < 0) {
            moverDerecha();
        } else {
            moverIzquierda();
        }
    }
});


updateCarousel();
const cards = document.querySelectorAll(".fade-card");
function animarTarjetas() {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 120) {
            card.classList.add("visible");
        }
    });
}
window.addEventListener("scroll", animarTarjetas);
window.addEventListener("load", animarTarjetas);

document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-in");

  function activarFade() {
    const trigger = window.innerHeight * 0.85;

    faders.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", activarFade);
  activarFade();


  const cards = document.querySelectorAll(".vivienda-card");
  cards.forEach((card) => card.classList.add("pre-anim"));

  function animarTarjetas() {
    cards.forEach((card, i) => {
      setTimeout(() => {
        card.classList.add("card-visible");
      }, 200 + i * 150);
    });
  }
  animarTarjetas();
});


function abrirPlazoleta() {
  document.getElementById("modal-plazoleta").classList.add("active");
  document.body.style.overflow = "hidden";
}

function cerrarPlazoleta() {
  document.getElementById("modal-plazoleta").classList.remove("active");
  document.body.style.overflow = "";
}
