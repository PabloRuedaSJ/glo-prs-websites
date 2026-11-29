
function revealOnScroll() {
  const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const underlines = document.querySelectorAll<HTMLElement>('[data-underline]');

  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-revealed'));
    underlines.forEach((n) => n.classList.add('is-underlined'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-revealed');
        io.unobserve(e.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -22% 0px' },
  );
  nodes.forEach((n) => io.observe(n));

  const uo = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-underlined');
        uo.unobserve(e.target);
      });
    },
    { threshold: 0.9, rootMargin: '0px 0px -14% 0px' },
  );
  underlines.forEach((n) => uo.observe(n));
}

revealOnScroll();
