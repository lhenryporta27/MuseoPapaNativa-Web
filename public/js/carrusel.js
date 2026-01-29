document.addEventListener("DOMContentLoaded", () => {
  const hero = document.getElementById("hero");

  const imagenes = [
    "img/cultural/coyllorpampa.webp",
    "img/cultural/portada2.webp",
    "img/cultural/chuquitambo1.webp",
  ];

  imagenes.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  let indice = 0;
  hero.style.backgroundImage = `url('${imagenes[indice]}')`;

  setInterval(() => {
    indice = (indice + 1) % imagenes.length;
    hero.classList.add("fade-out");

    setTimeout(() => {
      hero.style.backgroundImage = `url('${imagenes[indice]}')`;
      hero.classList.remove("fade-out");
    }, 200);
  }, 6000);
});
