function genreStamp() {
  const el = document.querySelector<HTMLButtonElement>('[data-genre]');
  if (!el) return;
  const genres: string[] = JSON.parse(el.dataset.genres ?? '[]');
  if (genres.length === 0) return;
  let i = 0;
  el.addEventListener('click', () => {
    i = (i + 1) % genres.length;
    el.textContent = genres[i];
    el.style.animation = 'none';
    void el.offsetWidth; // force reflow to restart the animation
    el.style.animation = 'bkStamp .6s cubic-bezier(.16,1,.3,1) both';
  });
}

genreStamp();