const animated = document.querySelectorAll('.fade-in, .slide-up');

function showOnScroll() {
  const trigger = window.innerHeight * 0.8;
  animated.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) el.classList.add('show');
  });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll();
