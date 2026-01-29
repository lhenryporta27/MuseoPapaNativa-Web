document.addEventListener("scroll", () => {
  const elementos = document.querySelectorAll(".eco-fade");
  elementos.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("eco-visible");
    }
  });
});

document.addEventListener("mousemove", (e) => {
  const cards = document.querySelectorAll(".eco-card");
  cards.forEach(card => {
    const speed = card.getAttribute("data-speed") || 1;
    const x = (window.innerWidth - e.pageX * speed) / 200;
    const y = (window.innerHeight - e.pageY * speed) / 200;
    card.style.transform = `translate(${x}px, ${y}px)`;
  });
});

document.addEventListener("mouseleave", () => {
  document.querySelectorAll(".eco-card").forEach(card => {
    card.style.transform = "translate(0,0)";
  });
});

document.querySelectorAll('.eco-empoderamiento-imagenes img').forEach(img => {
  img.addEventListener('mousemove', e => {
    const rect = img.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    img.style.transform = `scale(1.05) rotateX(${y * 8}deg) rotateY(${x * 8}deg)`;
  });
  img.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1)';
  });
});

const pasos = document.querySelectorAll('.eco-paso');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

pasos.forEach(paso => observer.observe(paso));

const vodkaSection = document.querySelector('.eco-vodka');
const vodkaBottle = document.querySelector('.eco-vodka-img img');
const vodkaText = document.querySelector('.eco-vodka-texto');

const observerVodka = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      vodkaBottle.classList.add('visible');
      vodkaText.classList.add('visible');
    }
  });
}, { threshold: 0.2 });


observerVodka.observe(vodkaSection);
const rutaItems = document.querySelectorAll(".eco-ruta-item");

const observerRuta = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });


rutaItems.forEach(item => observerRuta.observe(item));
(function () {
  const heroText = document.querySelector('.eco-hero-text');
  if (!heroText) return;

  const observerHero = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        heroText.classList.add('visible');
        observerHero.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  observerHero.observe(heroText);
})();
