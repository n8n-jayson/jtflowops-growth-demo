/* Cookie and storage choices, shared by both demo sites.
   Essential storage (cart, booking progress) always works. Demo analytics (the sales board and n8n)
   only runs after "Accept all" or after the visitor turns it on in "Manage preferences".
   Load after demo.js. Each site sets --cc (button colour) in its own CSS. */
(function () {
  var KEY = 'demo_consent', s2;
  var CSS = '.cc{position:fixed;left:16px;bottom:calc(var(--cc-b,0px) + 16px);z-index:90;width:min(460px,calc(100% - 32px));background:#fff;color:#14181b;border:1px solid #cfd5d8;border-radius:12px;box-shadow:0 18px 50px #0003;padding:22px 22px 18px;font:400 16px/1.5 system-ui,sans-serif;animation:ccin .35s ease-out}' +
    '.cc h2{font-size:20px!important;line-height:1.25!important;letter-spacing:0!important;margin:0 0 6px;font-weight:700}.cc p{margin:0 0 14px;color:#4a5358}.cc a{color:inherit;text-underline-offset:3px}' +
    '.cc-b{display:flex;flex-wrap:wrap;gap:8px}.cc-b button,.ccd button.cc-s{flex:1 1 auto;min-height:46px;padding:0 16px;border-radius:8px;border:2px solid #14181b;background:#fff;color:#14181b;font:700 15px/1.2 system-ui,sans-serif;cursor:pointer}' +
    '.cc-b .cc-y,.ccd .cc-y{background:var(--cc,#ffcb05);border-color:var(--cc,#ffcb05)}.cc-b button:hover,.ccd button:hover{filter:brightness(.95)}' +
    '.ccd{border:0;border-radius:14px;padding:0;width:min(520px,calc(100% - 32px));box-shadow:0 24px 70px #0005;font:400 16px/1.5 system-ui,sans-serif;color:#14181b}.ccd::backdrop{background:#0009}' +
    '.ccd form{padding:26px}.ccd h2{margin:0 0 6px;font-size:24px!important;line-height:1.2!important;letter-spacing:0!important}.ccd p{margin:0 0 16px;color:#4a5358}' +
    '.ccr{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;border-top:1px solid #e1e5e7;padding:14px 0}.ccr b{display:block}.ccr small{display:block;color:#5a6368;font-size:14px}' +
    '.ccr input{width:24px;height:24px;flex:none;margin-top:2px;accent-color:#14181b}.ccr .on{font-size:14px;font-weight:700;color:#2b7a3d;white-space:nowrap}' +
    '.ccd .cc-f{display:flex;gap:8px;margin-top:10px}.ccd .cc-x{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;background:none;font-size:26px;cursor:pointer;color:#4a5358}' +
    '@keyframes ccin{from{transform:translateY(20px);opacity:0}}@media(prefers-reduced-motion:reduce){.cc{animation:none}}';
  function get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function decide(a) {
    try { localStorage.setItem(KEY, JSON.stringify({ a: !!a, t: Date.now() })); } catch (e) {}
    var b = document.querySelector('.cc'); if (b) b.remove();
    if (window.Demo && Demo.consentChanged) Demo.consentChanged(!!a);
    document.dispatchEvent(new CustomEvent('demo-consent', { detail: { a: !!a } }));
  }
  var privacy = (document.currentScript && document.currentScript.dataset.privacy) || 'privacy.html';
  function dialog() {
    var d = document.getElementById('ccd');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'ccd'; d.className = 'ccd'; d.setAttribute('aria-labelledby', 'ccd-h');
      d.innerHTML = '<form method="dialog"><button type="button" class="cc-x" aria-label="Close">×</button><h2 id="ccd-h">Cookie preferences</h2><p>Choose what this site may keep in your browser. You can change this any time from the footer.</p>' +
        '<div class="ccr"><div><b>Essential</b><small>Keeps your cart, your booking steps and this choice. The site can’t work without it.</small></div><span class="on">Always on</span></div>' +
        '<label class="ccr"><div><b>Demo analytics</b><small>Counts clicks for the sales board and sends the click type, product and price to n8n. Never your name, email or address.</small></div><input type="checkbox" id="cc-a"></label>' +
        '<div class="ccr"><div><b>Advertising</b><small>This site has no advertising cookies.</small></div><span class="on" style="color:#5a6368">None used</span></div>' +
        '<div class="cc-f"><button class="cc-s" type="button" data-cc="save">Save choices</button><button class="cc-s cc-y" type="button" data-cc="all">Accept all</button></div></form>';
      document.body.appendChild(d);
      d.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (e.target === d || (b && b.classList.contains('cc-x'))) return d.close();
        if (!b) return; if (b.dataset.cc === 'all') { decide(true); d.close(); } if (b.dataset.cc === 'save') { decide(d.querySelector('#cc-a').checked); d.close(); }
      });
    }
    var c = get(); d.querySelector('#cc-a').checked = !!(c && c.a);
    d.showModal(); d.querySelector('#cc-a').focus();
  }
  function banner() {
    if (document.querySelector('.cc')) return;
    var b = document.createElement('section'); b.className = 'cc'; b.setAttribute('aria-label', 'Cookie choices');
    b.innerHTML = '<h2>Your privacy choices</h2><p>We keep your cart and booking in your browser. With your OK, we also count demo clicks for the sales board. No advertising cookies. <a href="' + privacy + '">Privacy policy</a></p>' +
      '<div class="cc-b"><button type="button" data-cc="no">Reject optional</button><button type="button" data-cc="pref">Manage preferences</button><button type="button" class="cc-y" data-cc="yes">Accept all</button></div>';
    b.addEventListener('click', function (e) { var x = e.target.closest('[data-cc]'); if (!x) return; if (x.dataset.cc === 'yes') decide(true); else if (x.dataset.cc === 'no') decide(false); else dialog(); });
    document.body.appendChild(b);
    var lift = function () { var s = document.querySelector('.dm'); document.documentElement.style.setProperty('--cc-b', s && s.isConnected ? s.offsetHeight + 'px' : '0px'); };
    lift(); setTimeout(lift, 400); new MutationObserver(lift).observe(document.body, { childList: true });
  }
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  /* Privacy and terms open in a window over the page. If the page can't be fetched (opened from a file), the link works as normal. */
  s2 = document.createElement('style'); s2.textContent = '.lgd{border:0;border-radius:16px;padding:0;width:min(820px,calc(100% - 24px));max-height:calc(100vh - 40px);box-shadow:0 30px 80px #0006;color:#14181b}.lgd::backdrop{background:#0009}.lgd .lgd-h{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px 14px 28px;border-bottom:1px solid #e1e5e7;z-index:1}.lgd .lgd-h a{font:600 15px system-ui,sans-serif;color:inherit}.lgd .lgd-x{width:44px;height:44px;border:0;background:#f0f2f3;border-radius:50%;font-size:24px;cursor:pointer}.lgd .lp{padding:8px 28px 34px!important}.lgd .lp .wrap{width:auto!important;max-width:none!important;padding:0!important}.lgd .lp h1{font-size:34px!important;margin-top:16px}';
  document.head.appendChild(s2);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.closest('.lgd-h') || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var href = a.getAttribute('href'); if (!/^(privacy|terms)\.html$/.test(href) || !/^https?:$/.test(location.protocol) || document.querySelector('main.lp')) return;
    e.preventDefault();
    fetch(href).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), body = doc.querySelector('main.lp'); if (!body) throw 0;
      var last = body.querySelector('.wrap > p:last-child'); if (last && /Back to the home page/.test(last.textContent)) last.remove();
      var d = document.getElementById('lgd'); if (!d) { d = document.createElement('dialog'); d.id = 'lgd'; d.className = 'lgd'; document.body.appendChild(d); d.addEventListener('click', function (ev) { if (ev.target === d || ev.target.closest('.lgd-x')) d.close(); }); }
      d.setAttribute('aria-label', doc.title); d.innerHTML = '<div class="lgd-h"><a href="' + href + '">Open as a full page</a><button type="button" class="lgd-x" aria-label="Close">×</button></div>';
      d.appendChild(document.importNode(body, true)); if (d.open) d.close(); d.showModal(); d.querySelector('.lgd-x').focus(); d.scrollTop = 0;
    }).catch(function () { location.href = href; });
  });
  window.DemoConsent = { get: get, open: dialog, decided: function () { return !!get(); } };
  document.addEventListener('DOMContentLoaded', function () {
    if (!get()) banner();
    document.addEventListener('click', function (e) { if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); dialog(); } });
  });
})();
