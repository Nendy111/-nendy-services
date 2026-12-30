/* Nendy Services · mesure d'audience anonyme (sans cookie, sans donnée personnelle).
   Envoie à Cura : les pages vues, les clics importants (appel découverte, WhatsApp, e-mail, réseaux)
   et les formulaires envoyés depuis les outils (quiz, score, challenge…). */
(function () {
  var EP = 'https://cura.nendyservices.com/api/site-event';
  if (navigator.webdriver || window.__nsStats) return;
  window.__nsStats = true;

  function rid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }
  function id(st, k) { try { var x = st.getItem(k); if (!x) { x = rid(); st.setItem(k, x); } return x; } catch (e) { return ''; } }
  var v = id(window.localStorage, 'ns_v'), s = id(window.sessionStorage, 'ns_s');

  // Origine de la visite : gardée pour toute la visite (le premier site d'arrivée compte).
  var o = null;
  try { o = JSON.parse(sessionStorage.getItem('ns_o') || 'null'); } catch (e) {}
  if (!o) {
    var q = new URLSearchParams(location.search);
    var r = document.referrer || '';
    if (r.indexOf(location.hostname) > -1) r = '';
    o = { ref: r, utm: q.get('utm_source') || '', camp: q.get('utm_campaign') || '' };
    try { sessionStorage.setItem('ns_o', JSON.stringify(o)); } catch (e) {}
  }

  function send(type, label) {
    var b = JSON.stringify({ type: type, path: location.pathname, label: label || '', ref: o.ref, utm_source: o.utm, utm_campaign: o.camp, v: v, s: s });
    try { if (navigator.sendBeacon && navigator.sendBeacon(EP, new Blob([b], { type: 'text/plain' }))) return; } catch (e) {}
    try { fetch(EP, { method: 'POST', body: b, keepalive: true, mode: 'cors', headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }
  window.nsTrack = send;

  // Clics importants
  function labelOf(h) {
    h = (h || '').toLowerCase();
    if (h.indexOf('calendar.notion.so') > -1) return h.indexOf('audit') > -1 ? 'Audit' : h.indexOf('appeldecouverte') > -1 ? 'Appel découverte' : 'Réservation';
    if (h.indexOf('wa.me/?') > -1 || h.indexOf('whatsapp.com/send') > -1) return 'Partage WhatsApp';
    if (h.indexOf('wa.me') > -1 || h.indexOf('whatsapp') > -1) return 'WhatsApp';
    if (h.indexOf('mailto:') === 0) return 'Email';
    if (h.indexOf('tel:') === 0) return 'Téléphone';
    if (h.indexOf('instagram.com') > -1) return 'Instagram';
    if (h.indexOf('linkedin.com') > -1) return 'LinkedIn';
    if (h.indexOf('tiktok.com') > -1) return 'TikTok';
    return '';
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var l = labelOf(a.getAttribute('href'));
    if (l) send('clic', l);
  }, true);

  // Demandes : tout envoi vers la boîte aux lettres de Nendy Hub (/functions/inscription)
  function demande(url, body) {
    if (String(url || '').indexOf('/functions/inscription') === -1) return;
    var t = 'Formulaire';
    try { var d = typeof body === 'string' ? JSON.parse(body) : null; if (d && d.type) t = String(d.type); } catch (e) {}
    send('demande', t);
  }
  var xo = XMLHttpRequest.prototype.open, xs = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m, u) { this.__nsUrl = u; return xo.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function (b) { try { demande(this.__nsUrl, b); } catch (e) {} return xs.apply(this, arguments); };
  if (window.fetch) {
    var f = window.fetch;
    window.fetch = function (u, opt) { try { demande(typeof u === 'string' ? u : u && u.url, opt && opt.body); } catch (e) {} return f.apply(this, arguments); };
  }

  send('vue');
})();
