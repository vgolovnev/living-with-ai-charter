// This edition also runs offline and in previews. Count only the public project.
(() => {
  const root = 'https://vgolovnev.github.io/living-with-ai-charter/';
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  const page = location.origin + location.pathname;
  if (!canonical?.startsWith(root) || (page !== canonical &&
      !(canonical === root && page === root + 'index.html'))) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      window.doNotTrack === '1') return;

  const token = document.currentScript?.dataset.site;
  if (!/^[0-9a-f]{32}$/i.test(token)) return;
  const beacon = document.createElement('script');
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.type = 'module';
  beacon.dataset.cfBeacon = JSON.stringify({token, spa: false});
  const load = () => document.head.append(beacon);
  if (document.prerendering) document.addEventListener('prerenderingchange', load, {once: true});
  else load();
})();
