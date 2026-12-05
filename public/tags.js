// Analytics and advertising tags for kspa.ae, carried over from the WordPress site:
// Google tag GT-PJWL76X, Google Tag Manager container GTM-MFHTS7J and Facebook pixel 235628015067575.
// The tags start as soon as the page has finished loading (or on the first
// interaction, if that comes earlier), so short visits are still counted.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
(function () {
  var started = false;
  var events = ['pointerdown', 'touchstart', 'keydown', 'scroll', 'mousemove'];
  function load(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }
  function start() {
    if (started) return;
    started = true;
    events.forEach(function (e) { window.removeEventListener(e, start); });
    gtag('js', new Date());
    gtag('config', 'GT-PJWL76X');
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    load('https://www.googletagmanager.com/gtag/js?id=GT-PJWL76X');
    load('https://www.googletagmanager.com/gtm.js?id=GTM-MFHTS7J');
    if (!window.fbq) {
      var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      load('https://connect.facebook.net/en_US/fbevents.js');
    }
    fbq('init', '235628015067575');
    fbq('track', 'PageView');
  }
  events.forEach(function (e) { window.addEventListener(e, start, { passive: true }); });
  function later() { setTimeout(start, 0); }
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();
