(function () {
  const button = document.getElementById('motion-control');
  if (!button) return;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = media.matches;
  try { paused = paused || localStorage.getItem('adbongo-motion') === 'off'; } catch (_) {}
  function sync() {
    document.documentElement.classList.toggle('motion-off', paused || media.matches);
    button.textContent = paused ? 'Resume motion' : 'Pause motion';
    button.setAttribute('aria-pressed', String(paused));
  }
  button.hidden = false;
  sync();
  button.addEventListener('click', function () {
    paused = !paused; sync();
    try { localStorage.setItem('adbongo-motion', paused ? 'off' : 'on'); } catch (_) {}
  });
  media.addEventListener('change', sync);
})();
