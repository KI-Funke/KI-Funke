/* Cookie-Banner mit Einwilligung (Google Consent Mode v2) – eingebunden auf allen Seiten.
   Die Grundeinstellung "alles abgelehnt" und das Laden des Google-Tags (gtag.js) stehen ganz oben im <head> jeder Seite
   (window.kfTagLaden). Diese Datei zeigt das Banner, speichert die Wahl und öffnet es über
   "Cookie-Einstellungen" im Footer wieder (Elemente mit data-cookie-einstellungen). */
(function () {
  var SCHLUESSEL = 'kf-cookie-wahl'; // 'ja' oder 'nein'
  var ALLES_JA = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  var ALLES_NEIN = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };

  function lesen() { try { return localStorage.getItem(SCHLUESSEL); } catch (e) { return null; } }
  function speichern(wert) { try { localStorage.setItem(SCHLUESSEL, wert); } catch (e) {} }
  function gtag() { window.dataLayer = window.dataLayer || []; window.dataLayer.push(arguments); }

  // Conversion: Seiten mit <body data-conversion="..."> melden das Ereignis, aber nur mit Einwilligung und nur einmal
  var conversionGemeldet = false;
  function conversion() {
    var name = document.body.getAttribute('data-conversion');
    if (!name || conversionGemeldet || lesen() !== 'ja') return;
    conversionGemeldet = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name });
  }

  var css =
    '.kf-consent{position:fixed;left:16px;bottom:16px;z-index:2147483002;width:min(560px,calc(100vw - 32px));padding:18px 20px;' +
      'border:1px solid #262931;border-radius:18px;background:#14161b;color:#f3f1ec;box-shadow:0 24px 60px -12px rgba(0,0,0,.85);' +
      'font:400 16px/1.5 "Schibsted Grotesk",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
    '.kf-consent[hidden]{display:none}' +
    '.kf-consent p{margin:0;color:#d9d7d2}' +
    '.kf-consent a{color:#ff7a45;text-underline-offset:3px}' +
    '.kf-consent-knoepfe{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}' +
    /* beide Knöpfe absichtlich identisch gestaltet: gleich groß, gleich auffällig */
    '.kf-consent-knoepfe button{min-height:46px;padding:0 16px;border:2px solid #f3f1ec;border-radius:999px;background:#f3f1ec;color:#07080b;' +
      'font:700 16px/1 "Schibsted Grotesk",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '.kf-consent-knoepfe button:hover{background:#fff;border-color:#fff}' +
    '.kf-consent-knoepfe button:focus-visible{outline:3px solid #ff5a1f;outline-offset:2px}' +
    '@media (max-width:767px){.kf-consent{left:12px;right:12px;bottom:12px;width:auto;padding:16px}}' +
    /* Solange das Banner offen ist: Chat-Knöpfe darüber schieben und unten Platz lassen, damit nichts dauerhaft verdeckt wird */
    'body.kf-banner-offen{padding-bottom:calc(var(--kf-banner-h,0px) + 24px)}' +
    '@media (max-width:767px){' +
      'body.kf-banner-offen .kf-chat-knopf{bottom:calc(var(--kf-banner-h,0px) + 24px)}' +
      'body.kf-banner-offen .kf-chat-hinweis{bottom:calc(var(--kf-banner-h,0px) + 92px)}' +
      'body.kf-banner-offen button[aria-label="Open chat"]{bottom:calc(var(--kf-banner-h,0px) + 24px)!important}' +
    '}';
  var stil = document.createElement('style');
  stil.textContent = css;
  document.head.appendChild(stil);

  var banner = document.createElement('section');
  banner.className = 'kf-consent';
  banner.hidden = true;
  banner.setAttribute('aria-label', 'Cookie-Einwilligung');
  banner.innerHTML =
    '<p>Ich nutze Google Ads, um zu messen, ob meine Anzeigen Anfragen bringen. Dafür brauche ich Ihre Einwilligung. ' +
    'Mehr in der <a href="datenschutz.html#google-ads">Datenschutzerklärung</a>.</p>' +
    '<div class="kf-consent-knoepfe">' +
      '<button type="button" data-wahl="nein">Ablehnen</button>' +
      '<button type="button" data-wahl="ja">Akzeptieren</button>' +
    '</div>';
  document.body.appendChild(banner);

  var hoeheBeobachter = window.ResizeObserver ? new ResizeObserver(hoeheSetzen) : null;
  function hoeheSetzen() {
    document.documentElement.style.setProperty('--kf-banner-h', banner.offsetHeight + 16 + 'px');
  }
  function zeigen(fokus) {
    banner.hidden = false;
    document.body.classList.add('kf-banner-offen');
    hoeheSetzen();
    if (hoeheBeobachter) hoeheBeobachter.observe(banner);
    if (fokus) banner.querySelector('button').focus();
  }
  function verstecken() {
    banner.hidden = true;
    document.body.classList.remove('kf-banner-offen');
    if (hoeheBeobachter) hoeheBeobachter.unobserve(banner);
  }

  // Google-Cookies dieser Domain löschen (beim Widerruf)
  function googleCookiesLoeschen() {
    var teile = location.hostname.split('.');
    var domains = ['', location.hostname, '.' + location.hostname];
    if (teile.length > 1) domains.push('.' + teile.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^(_gcl|_ga|_gid|_gat|_dc_gtm)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  banner.addEventListener('click', function (e) {
    var knopf = e.target.closest('button[data-wahl]');
    if (!knopf) return;
    var vorher = lesen();
    var wahl = knopf.getAttribute('data-wahl');
    speichern(wahl);
    verstecken();
    if (wahl === 'ja') {
      gtag('consent', 'update', ALLES_JA);
      if (typeof window.kfTagLaden === 'function') window.kfTagLaden();
      conversion();
    } else {
      gtag('consent', 'update', ALLES_NEIN);
      // Wer vorher zugestimmt hatte und jetzt widerruft: Google-Cookies löschen und neu laden, damit das Script nicht weiterläuft
      if (vorher === 'ja') { googleCookiesLoeschen(); location.reload(); }
    }
  });

  // "Cookie-Einstellungen" im Footer öffnet das Banner wieder
  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-cookie-einstellungen]');
    if (!link) return;
    e.preventDefault();
    zeigen(true);
  });

  // Erstbesuch: Banner zeigen. Bei gespeicherter Zustimmung lädt der Kopf-Code das Google-Tag bereits.
  var gespeichert = lesen();
  if (gespeichert !== 'ja' && gespeichert !== 'nein') zeigen(false);
  conversion();
})();
