// Behaviour for /anpr-boom-barrier-system: loads the 3D demo only when asked, and counts WhatsApp
// clicks in the site's own first-party log (no cookies, no third parties). External file because the
// site's content security policy does not allow inline scripts.
(function () {
  var stage = document.getElementById('stage');
  var msg = document.getElementById('msg');
  var frame = null;

  function start() {
    if (frame || !stage) return;
    stage.classList.add('is-live');
    msg.textContent = 'Loading the demo\u2026';
    frame = document.createElement('iframe');
    frame.src = '/anpr/scene.html#demo';
    frame.title = '3D simulation of a car being recognised by its number plate and entering an apartment gate through an ANPR boom barrier';
    frame.setAttribute('scrolling', 'no');
    stage.appendChild(frame);
  }

  window.addEventListener('message', function (e) {
    if (e.origin !== window.location.origin || !frame || e.source !== frame.contentWindow) return;
    var kind = e.data && e.data.anpr;
    if (kind === 'ready') {
      stage.classList.add('is-ready');
      msg.textContent = '';
    } else if (kind === 'fail') {
      stage.classList.remove('is-live');
      frame.remove();
      frame = null;
      msg.textContent = 'The 3D demo could not start on this device.';
    }
  });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var play = document.getElementById('play');
  if (play) play.addEventListener('click', start);

  var watch = document.getElementById('watch');
  if (watch) watch.addEventListener('click', function (e) {
    e.preventDefault();
    var demo = document.getElementById('demo');
    if (demo) demo.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    start();
  });

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.href.indexOf('https://wa.me/') !== 0) return;
    var body = JSON.stringify({ type: 'whatsapp_click', product: 'none', page: window.location.pathname });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon('/api/events', new Blob([body], { type: 'application/json' }))) return;
    } catch (err) { /* fall through */ }
    fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
  }, true);
})();
