/* Festtags-Hinweis Weihnachten/Jahreswechsel 2026/27.
   Erscheint einmal pro Besucher beim ersten Seitenaufruf und schaltet sich ab dem 04.01.2027 selbst ab.
   Danach können diese Datei, die <script>-Einbindungen und images/festtage-2026*.webp entfernt werden. */
(function () {
  var KEY = 'hs_festtage_2026';
  if (new Date() >= new Date(2027, 0, 4)) return;
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}

  var css =
    '.hs-fest{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;' +
    'padding:12px;background:rgba(6,14,22,.74);opacity:0;transition:opacity .25s ease}' +
    '.hs-fest.is-open{opacity:1}' +
    '.hs-fest-box{position:relative;display:flex;max-width:100%}' +
    '.hs-fest-box picture{display:flex}' +
    '.hs-fest img{display:block;width:auto;height:auto;max-width:min(calc(100vw - 24px),760px);' +
    'max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);border-radius:14px;' +
    'box-shadow:0 18px 50px rgba(0,0,0,.45)}' +
    '.hs-fest-close{position:absolute;top:4px;right:4px;width:40px;height:40px;border:0;border-radius:50%;' +
    'background:#fff;color:#0f1f2e;font:400 28px/1 system-ui,sans-serif;cursor:pointer;padding:0 0 3px;' +
    'box-shadow:0 2px 10px rgba(0,0,0,.35)}' +
    '.hs-fest-close:focus-visible{outline:3px solid #c3a46a;outline-offset:2px}';

  var alt = 'Weihnachten und Jahreswechsel: Für Sie da. Bis Mittwoch, 23.12., wie gewohnt. ' +
    'Ab Montag, 04.01.2027, wie gewohnt. Frohe Festtage wünscht Ihr Hoffnungsohr-Team.';

  var wrap = document.createElement('div');
  wrap.className = 'hs-fest';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', 'Hinweis zu Weihnachten und Jahreswechsel');
  wrap.innerHTML =
    '<div class="hs-fest-box"><picture>' +
    '<source media="(max-width:700px) and (orientation:portrait)" srcset="/images/festtage-2026-mobil.webp">' +
    '<img alt="' + alt + '"></picture>' +
    '<button type="button" class="hs-fest-close" aria-label="Hinweis schließen">×</button></div>';

  var img = wrap.querySelector('img');
  var btn = wrap.querySelector('button');

  // Erst anzeigen, wenn das Bild geladen ist (kein leerer Kasten).
  img.onload = function () {
    img.onload = null;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var lastFocus = document.activeElement;
    var overflow = document.documentElement.style.overflow;
    document.body.appendChild(wrap);
    document.documentElement.style.overflow = 'hidden';
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    requestAnimationFrame(function () { wrap.classList.add('is-open'); });
    btn.focus({ preventScroll: true });

    function close() {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = overflow;
      wrap.remove();
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { e.preventDefault(); btn.focus(); }
    }
    document.addEventListener('keydown', onKey);
    btn.addEventListener('click', close);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  };
  img.src = '/images/festtage-2026.webp';
})();
