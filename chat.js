/* Robofy-Chat erst nach Klick laden (Zwei-Klick-Lösung) – eingebunden auf allen Seiten.
   Beim Seitenaufruf gibt es KEINE Verbindung zu Robofy. Unten rechts steht ein eigener Chat-Knopf
   im Robofy-Look. Erster Klick: kurzer Hinweis mit "Chat starten" / "Abbrechen".
   Erst nach "Chat starten" wird das Robofy-Programm nachgeladen und der Chat geöffnet.
   Andere Knöpfe (z. B. "Jetzt ausprobieren") rufen window.kfChatStarten(this) auf. */
(function () {
  var PID = '4740';
  var CID = '6yVMIreD1zwwVTJgNh9tzM2h43vsd7iPMniNgx2ariw';
  var SRC = 'https://agents.robofy.ai/embed/agent-widget.js';

  // Gleiche Grafik wie der gestaltete Robofy-Knopf: orange mit weißer Sprechblase und Augen
  var BILD = 'url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2056%2056%22%3E%3Cstyle%3E%20.blick%20%7B%20animation%3A%20blick%206s%20ease-in-out%20infinite%3B%20%7D%20.lid%20%7B%20animation%3A%20blinzeln%206s%20linear%20infinite%3B%20transform-origin%3A%2028px%2026px%3B%20%7D%20%40keyframes%20blick%20%7B%200%25%2C%2018%25%20%7B%20transform%3A%20translateX(0)%3B%20%7D%2026%25%2C%2042%25%20%7B%20transform%3A%20translateX(-3.5px)%3B%20%7D%2052%25%2C%2068%25%20%7B%20transform%3A%20translateX(3.5px)%3B%20%7D%2078%25%2C%20100%25%20%7B%20transform%3A%20translateX(0)%3B%20%7D%20%7D%20%40keyframes%20blinzeln%20%7B%200%25%2C%2086%25%2C%2092%25%2C%20100%25%20%7B%20transform%3A%20scaleY(1)%3B%20%7D%2089%25%20%7B%20transform%3A%20scaleY(.12)%3B%20%7D%20%7D%20%40media%20(prefers-reduced-motion%3A%20reduce)%20%7B%20.blick%2C%20.lid%20%7B%20animation%3A%20none%3B%20%7D%20%7D%20%3C%2Fstyle%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M15%2013h26a7%207%200%200%201%207%207v12a7%207%200%200%201-7%207H27l-8%206.5V39h-4a7%207%200%200%201-7-7V20a7%207%200%200%201%207-7z%22%2F%3E%3Cg%20class%3D%22lid%22%3E%3Cg%20class%3D%22blick%22%20fill%3D%22%2307080b%22%3E%3Cellipse%20cx%3D%2221.5%22%20cy%3D%2226%22%20rx%3D%223.4%22%20ry%3D%224.6%22%2F%3E%3Cellipse%20cx%3D%2234.5%22%20cy%3D%2226%22%20rx%3D%223.4%22%20ry%3D%224.6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E")';

  var css =
    '.kf-chat-knopf{position:fixed;right:24px;bottom:24px;z-index:2147483000;width:56px;height:56px;padding:0;border:0;border-radius:50%;cursor:pointer;' +
      'background:#ff5a1f ' + BILD + ' center/100% no-repeat;box-shadow:0 8px 24px -6px rgba(0,0,0,.6);touch-action:manipulation;transition:transform .15s}' +
    '.kf-chat-knopf:hover{transform:scale(1.06)}' +
    '.kf-chat-knopf:focus-visible{outline:3px solid #f3f1ec;outline-offset:3px}' +
    '.kf-chat-knopf[aria-busy="true"]{cursor:progress;opacity:.8}' +
    '@media (min-width:768px){.kf-chat-knopf{width:46px;height:46px;right:14px;bottom:14px}}' +
    '.kf-chat-hinweis{position:fixed;right:14px;bottom:92px;z-index:2147483001;width:min(340px,calc(100vw - 28px));max-height:calc(100dvh - 110px);overflow:auto;padding:18px 18px 16px;' +
      'border:1px solid rgba(255,90,31,.55);border-radius:18px;background:#14161b;color:#f3f1ec;box-shadow:0 24px 60px -12px rgba(0,0,0,.85);' +
      'font:400 16px/1.5 "Schibsted Grotesk",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
    '@media (min-width:768px){.kf-chat-hinweis{bottom:72px}}' +
    '.kf-chat-hinweis[hidden]{display:none}' +
    '.kf-chat-hinweis h2{margin:0 0 8px;font:700 17px/1.3 "Schibsted Grotesk",system-ui,sans-serif;text-transform:none;letter-spacing:0}' +
    '.kf-chat-hinweis p{margin:0;color:#c9c7c2}' +
    '.kf-chat-hinweis a{color:#ff7a45;text-underline-offset:3px}' +
    '.kf-chat-hinweis .kf-chat-fehler{margin-top:10px;color:#ffb199}' +
    '.kf-chat-knoepfe{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}' +
    '.kf-chat-knoepfe button{flex:1 1 120px;min-height:46px;padding:0 16px;border-radius:999px;font:700 16px/1 "Schibsted Grotesk",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '.kf-chat-start{border:2px solid #ff5a1f;background:#ff5a1f;color:#07080b}' +
    '.kf-chat-start:hover{background:#ff7a45;border-color:#ff7a45}' +
    '.kf-chat-abbrechen{border:2px solid #3a3e47;background:transparent;color:#f3f1ec}' +
    '.kf-chat-abbrechen:hover{border-color:#f3f1ec}' +
    '.kf-chat-knoepfe button:focus-visible{outline:3px solid #f3f1ec;outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){.kf-chat-knopf{transition:none}}';

  var stil = document.createElement('style');
  stil.textContent = css;
  document.head.appendChild(stil);

  var knopf = document.createElement('button');
  knopf.type = 'button';
  knopf.className = 'kf-chat-knopf';
  knopf.setAttribute('aria-label', 'Chat öffnen');
  knopf.setAttribute('aria-haspopup', 'dialog');
  knopf.setAttribute('aria-expanded', 'false');
  knopf.setAttribute('aria-controls', 'kf-chat-hinweis');

  var hinweis = document.createElement('div');
  hinweis.className = 'kf-chat-hinweis';
  hinweis.id = 'kf-chat-hinweis';
  hinweis.hidden = true;
  hinweis.setAttribute('role', 'dialog');
  hinweis.setAttribute('aria-labelledby', 'kf-chat-hinweis-titel');
  hinweis.setAttribute('aria-describedby', 'kf-chat-hinweis-text');
  hinweis.innerHTML =
    '<h2 id="kf-chat-hinweis-titel">Chat starten?</h2>' +
    '<p id="kf-chat-hinweis-text">Beim Start wird der Chat des Anbieters Robofy geladen. Dabei werden Daten an Robofy übertragen. Mehr in der <a href="datenschutz.html#chat">Datenschutzerklärung</a>.</p>' +
    '<p class="kf-chat-fehler" role="alert" hidden></p>' +
    '<div class="kf-chat-knoepfe"><button type="button" class="kf-chat-start">Chat starten</button><button type="button" class="kf-chat-abbrechen">Abbrechen</button></div>';

  document.body.appendChild(hinweis);
  document.body.appendChild(knopf);

  var startKnopf = hinweis.querySelector('.kf-chat-start');
  var abbrechenKnopf = hinweis.querySelector('.kf-chat-abbrechen');
  var fehler = hinweis.querySelector('.kf-chat-fehler');
  var ausloeser = null;
  var status = 'aus'; // aus | laedt | bereit

  function hinweisZeigen(von) {
    ausloeser = von || knopf;
    fehler.hidden = true;
    hinweis.hidden = false;
    knopf.setAttribute('aria-expanded', 'true');
    startKnopf.focus();
  }
  function hinweisSchliessen(fokusZurueck) {
    if (hinweis.hidden) return;
    hinweis.hidden = true;
    knopf.setAttribute('aria-expanded', 'false');
    if (fokusZurueck && ausloeser && document.contains(ausloeser)) ausloeser.focus();
  }

  function widget() { var w = window.AgentWidget; return w && typeof w.open === 'function' ? w : null; }
  function oeffnen() { var w = widget(); if (w) w.open(); }

  function laden() {
    if (status === 'bereit') { oeffnen(); return; }
    if (status === 'laedt') return;
    status = 'laedt';
    knopf.setAttribute('aria-busy', 'true');
    var s = document.createElement('script');
    s.src = SRC + '?v=' + Date.now();
    s.setAttribute('data-pid', PID);
    s.setAttribute('data-cid', CID);
    s.onerror = function () { s.remove(); scheitern(); };
    document.body.appendChild(s);

    var versuche = 0;
    (function warten() {
      var w = widget();
      if (!w) { if (++versuche < 60) setTimeout(warten, 250); else scheitern(); return; }
      status = 'bereit';
      knopf.removeAttribute('aria-busy');
      if (typeof w.on === 'function') {
        w.on('open', function () { document.body.classList.add('chat-auf'); });
        w.on('close', function () { document.body.classList.remove('chat-auf'); });
      }
      w.open();
      // Ab jetzt übernimmt der Robofy-Knopf (gleicher Look); unseren eigenen ausblenden
      knopf.hidden = true;
    })();
  }

  function scheitern() {
    status = 'aus';
    knopf.removeAttribute('aria-busy');
    knopf.hidden = false;
    fehler.textContent = 'Der Chat konnte leider nicht geladen werden (z. B. wegen eines Werbeblockers). Schreiben Sie mir gern über das Kontaktformular.';
    fehler.hidden = false;
    hinweis.hidden = false;
    knopf.setAttribute('aria-expanded', 'true');
  }

  // Öffentlich: von anderen Knöpfen aus starten
  window.kfChatStarten = function (von) {
    if (status === 'bereit') { oeffnen(); return; }
    hinweisZeigen(von);
  };

  knopf.addEventListener('click', function () {
    if (!hinweis.hidden) hinweisSchliessen(true); else window.kfChatStarten(knopf);
  });
  startKnopf.addEventListener('click', function () {
    hinweisSchliessen(false);
    laden();
  });
  abbrechenKnopf.addEventListener('click', function () { hinweisSchliessen(true); });

  // ESC schließt, Klick daneben schließt, Fokus bleibt im Hinweis
  document.addEventListener('keydown', function (e) {
    if (hinweis.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); hinweisSchliessen(true); return; }
    if (e.key === 'Tab') {
      var teile = hinweis.querySelectorAll('a[href], button');
      var erstes = teile[0], letztes = teile[teile.length - 1];
      if (e.shiftKey && document.activeElement === erstes) { e.preventDefault(); letztes.focus(); }
      else if (!e.shiftKey && document.activeElement === letztes) { e.preventDefault(); erstes.focus(); }
      else if (!hinweis.contains(document.activeElement)) { e.preventDefault(); erstes.focus(); }
    }
  });
  document.addEventListener('click', function (e) {
    if (hinweis.hidden) return;
    if (hinweis.contains(e.target) || knopf.contains(e.target)) return;
    if (ausloeser && ausloeser !== knopf && ausloeser.contains(e.target)) return;
    hinweisSchliessen(false);
  });
})();
