(() => {
  'use strict';
  if (window.top !== window) return;
  const key = '__Host-lume_tv_ref=';
  const valid = /^[a-f0-9]{32}$/;
  const refs = new URLSearchParams(location.search).getAll('ref');
  let saved = '';
  try { saved = document.cookie.split(';').map(x => x.trim()).find(x => x.startsWith(key))?.slice(key.length) || ''; } catch {}
  const ref = refs.length === 1 && valid.test(refs[0]) ? refs[0] : saved;
  if (!valid.test(ref)) return;
  // A public campaign id only. No credentials, device or login information.
  function remember() {
    try { document.cookie = key + ref + '; Secure; Path=/; SameSite=Lax; Max-Age=31536000'; } catch {}
  }
  remember();
  document.addEventListener('click', event => {
    const a = event.target.closest?.('#baixar a[href]');
    if (a && /\.(apk|ipa|exe|zip)$/i.test(new URL(a.href).pathname)) remember();
  },true);
  for (const link of document.querySelectorAll('[data-assinar]')) {
    const to = new URL(link.href);
    to.searchParams.set('ref', ref);
    link.href = to.href;
  }
  // The receiving phone opens our site before following the official download.
  // Render locally so that no external QR generator receives a campaign id.
  const img = document.getElementById('dlQrImg');
  if (!img) return;
  const script = document.createElement('script');
  script.src = 'js/qr-local.js';
  script.onload = () => {
    const images = new Map();
    function update() {
      const kind = /\/qr-(android|firestick|arm64|iphone|site)\.svg(?:\?|$)/.exec(img.getAttribute('src'))?.[1];
      if (!kind) return;
      if (!images.has(kind)) {
        const url = 'https://lume-tv-be0.pages.dev/' + (kind === 'site' ? '?' : 'receber?app=' + kind + '&') + 'ref=' + ref;
        const qr = new window.LumeQR(-1, 0); // medium error correction
        qr.addData(url);
        qr.make();
        const n = qr.getModuleCount(), size = n + 8;
        let path = '';
        for (let y=0; y<n; y++) for (let x=0; x<n; x++) {
          if (qr.isDark(y,x)) path += 'M'+(x+4)+' '+(y+4)+'h1v1h-1z';
        }
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'"/></svg>';
        images.set(kind, 'data:image/svg+xml,'+encodeURIComponent(svg));
      }
      img.src = images.get(kind);
    }
    new MutationObserver(update).observe(img, {attributes:true, attributeFilter:['src']});
    update();
  };
  document.head.appendChild(script);
})();
