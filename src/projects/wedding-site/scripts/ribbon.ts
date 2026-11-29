function ribbonAndHeader() {
  const ribbon = document.querySelector<HTMLElement>('[data-ribbon]');
  const fill = document.querySelector<HTMLElement>('[data-ribbon-fill]');
  const folio = document.querySelector<HTMLElement>('[data-folio]');
  const chapters = Array.from(
    document.querySelectorAll<HTMLElement>('[data-chapter]'),
  );

  const fitRibbon = () => {
    if (ribbon) ribbon.style.display = window.innerWidth < 1180 ? 'none' : 'flex';
  };
  window.addEventListener('resize', fitRibbon);
  fitRibbon();

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, y / max) : 0;

    if (fill) fill.style.height = 26 + p * (window.innerHeight * 0.52) + 'px';

    if (folio) {
      const current = chapters
        .filter((c) => c.getBoundingClientRect().top < window.innerHeight * 0.4)
        .pop();
      const label = current ? current.dataset.chapter + ' · ' : '';
      folio.textContent = label + 'pág. ' + Math.max(1, Math.round(p * 194));
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

ribbonAndHeader();