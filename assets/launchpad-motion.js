(function () {
  const buttons = Array.from(document.querySelectorAll('#motion-control, [data-motion-toggle]'));
  if (!buttons.length) return;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let choice = null;
  try { choice = localStorage.getItem('adbongo-motion'); } catch (_) {}
  function isStopped() { return choice === 'off' || (choice !== 'on' && media.matches); }
  function sync() {
    const stopped = isStopped();
    document.documentElement.classList.toggle('motion-off', stopped);
    document.documentElement.classList.toggle('motion-on', choice === 'on');
    buttons.forEach(function (button) {
      button.textContent = stopped ? 'Resume motion' : 'Pause motion';
      button.setAttribute('aria-pressed', String(stopped));
    });
  }
  buttons.forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      choice = isStopped() ? 'on' : 'off';
      sync();
      try { localStorage.setItem('adbongo-motion', choice); } catch (_) {}
    });
  });
  sync();
  if (media.addEventListener) media.addEventListener('change', sync);
  else if (media.addListener) media.addListener(sync);
})();
