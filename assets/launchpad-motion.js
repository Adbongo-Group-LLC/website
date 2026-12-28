(function () {
  const buttons = Array.from(document.querySelectorAll('#motion-control, [data-motion-toggle]'));
  if (!buttons.length) return;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = media.matches;
  try { paused = paused || localStorage.getItem('adbongo-motion') === 'off'; } catch (_) {}
  function sync() {
    const stopped = paused || media.matches;
    document.documentElement.classList.toggle('motion-off', stopped);
    buttons.forEach(function (button) {
      button.textContent = stopped ? 'Resume motion' : 'Pause motion';
      button.setAttribute('aria-pressed', String(stopped));
    });
  }
  buttons.forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      paused = !paused; sync();
      try { localStorage.setItem('adbongo-motion', paused ? 'off' : 'on'); } catch (_) {}
    });
  });
  sync();
  media.addEventListener('change', sync);
})();
