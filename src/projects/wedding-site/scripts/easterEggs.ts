/**
 * Easter eggs of the book: heart rain (drop cap, "teresa", acorn), secret
 * page ("fin", acorn) and the title of an inactive tab.
 */

const reduceMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

function rainItems() {
  if (reduceMotion()) return;
  const host = document.querySelector<HTMLElement>('[data-leaves]');
  if (!host) return;
  const glyphs = ['❤️', '💕', '💞', '🦆'];
  for (let i = 0; i < 24; i++) {
    const leaf = document.createElement('div');
    leaf.textContent = glyphs[i % glyphs.length];
    leaf.style.cssText =
      'position:absolute;top:0;font-size:' +
      (14 + Math.random() * 16) +
      'px;opacity:.75;left:' +
      Math.random() * 100 +
      'vw;animation:bkFall ' +
      (4 + Math.random() * 3.5) +
      's linear ' +
      Math.random() * 1.6 +
      's forwards';
    host.appendChild(leaf);
    setTimeout(() => leaf.remove(), 9000);
  }
}

function revealSecret() {
  const secret = document.querySelector<HTMLElement>('[data-secret]');
  if (secret) secret.hidden = false;
}

function easterEggs() {
  const cap = document.querySelector<HTMLElement>('[data-cap]');
  if (cap) {
    const letters = ['H', 'É', '¿', '✦', 'T', 'P'];
    let i = 0;
    cap.addEventListener('click', () => {
      i = (i + 1) % letters.length;
      cap.textContent = letters[i];
      if (i === 3) rainItems();
    });
  }

  let buffer = '';
  window.addEventListener('keydown', (e) => {
    if (!e.key || e.key.length !== 1) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-8);
    if (buffer.endsWith('teresa')) rainItems();
    if (buffer.endsWith('fin')) revealSecret();
  });

  const acorn = document.querySelector<HTMLElement>('[data-acorn]');
  acorn?.addEventListener('click', () => {
    revealSecret();
    rainItems();
  });

  // Keep the real title when the tab is hidden and restore it on return.
  let title = document.title;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      title = document.title;
      document.title = '¿Abandonas el libro por la mitad?';
    } else {
      document.title = title;
    }
  });
}

easterEggs();
