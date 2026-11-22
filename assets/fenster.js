// Fenster „More about Patronfall“: natives <dialog>, öffnet auch per #patronfall (Link aus Posts).
(() => {
  const HASH = '#patronfall';
  const d = document.getElementById('patronfall');
  if (!d || !d.showModal) return;  // alle Zielbrowser (Safari ≥15.4) können <dialog>
  const bereinige = () => { if (location.hash === HASH) history.replaceState(null, '', location.pathname + location.search); };
  const auf = () => {
    if (d.open) return;
    d.showModal();
    const inhalt = d.querySelector('.fenster-inhalt');
    if (inhalt) inhalt.scrollTop = 0;
  };
  const zu = () => { if (d.open) d.close(); bereinige(); };  // synchron, vor einem Link-Sprung
  document.querySelectorAll('[data-oeffne="patronfall"]').forEach(b => b.addEventListener('click', () => { auf(); history.replaceState(null, '', HASH); }));
  d.querySelectorAll('[data-schliesse]').forEach(b => b.addEventListener('click', zu));
  let downAufRand = false;  // nur schließen, wenn Klick am Rand beginnt und endet (nicht bei Textauswahl)
  d.addEventListener('mousedown', e => { downAufRand = e.target === d; });
  let upAufRand = false;
  d.addEventListener('mouseup', e => { upAufRand = e.target === d; });
  d.addEventListener('click', e => { if (e.target === d && downAufRand && upAufRand) zu(); downAufRand = upAufRand = false; });
  d.addEventListener('close', bereinige);
  const folgeHash = () => { if (location.hash === HASH) auf(); else if (d.open) d.close(); };
  addEventListener('hashchange', folgeHash);
  folgeHash();
})();
