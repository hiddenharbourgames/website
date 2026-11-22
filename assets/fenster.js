// Fenster „More about Patronfall“: natives <dialog>, öffnet auch per #patronfall (Link aus Posts).
(() => {
  const d = document.getElementById('patronfall');
  if (!d || !d.showModal) return;
  const auf = () => { if (!d.open) { d.showModal(); d.querySelector('.fenster-inhalt').scrollTop = 0; } };
  const zu = () => { if (d.open) d.close(); };
  document.querySelectorAll('[data-oeffne="patronfall"]').forEach(b => b.addEventListener('click', () => { auf(); history.replaceState(null, '', '#patronfall'); }));
  d.querySelectorAll('[data-schliesse]').forEach(b => b.addEventListener('click', zu));
  d.addEventListener('click', e => { if (e.target === d) zu(); });  // Klick auf den Rand schließt
  d.addEventListener('close', () => { if (location.hash === '#patronfall') history.replaceState(null, '', location.pathname); });
  if (location.hash === '#patronfall') auf();
  addEventListener('hashchange', () => { if (location.hash === '#patronfall') auf(); });
})();
