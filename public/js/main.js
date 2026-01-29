let lastScrollTop = 0;
const navbar = document.querySelector('.navbar-louvre');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll > lastScrollTop && currentScroll > 120) {
    navbar.style.top = "-80px";
  } else {
    navbar.style.top = "0";
  }

  lastScrollTop = Math.max(currentScroll, 0);
});
