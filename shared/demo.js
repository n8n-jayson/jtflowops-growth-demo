/* Shared demo engine: click tracking, demo orders, and the "behind the scenes" strip.
   Everything stays in this browser. Nothing is charged, emailed or texted. */
(function () {
  'use strict';
  var mem = {};
  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } }
  function set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var EV = 'demo_events', N8N = 'demo_n8n_url', PEND = 'demo_pending', HIDE = 'demo_strip_hidden';

  /* What would run in n8n after each action: [step, tool, when] */
  var FLOWS = {
    forcemech: {
      lead: ['Chair finder finished', [['Save answers', 'Google Sheets', 'now'], ['Email the matched chair', 'Gmail', 'now'], ['Alert a mobility specialist', 'Slack', 'now'], ['Follow-up call task', 'Task board', 'next day'], ['Reminder if no order', 'Gmail', 'day 3']]],
      test_drive: ['Test drive requested', [['Save the request', 'Google Sheets', 'now'], ['Confirmation email', 'Gmail', 'now'], ['Alert the dealer', 'Gmail', 'now'], ['Remind the dealer', 'Gmail', 'next day'], ['Ask how it went', 'Gmail', 'after the visit']]],
      checkout_start: ['Checkout opened', [['Save contact and cart', 'Google Sheets', 'now'], ['Wait for the order', 'n8n', '1 hour'], ['Cart reminder if unpaid', 'Gmail', '1 hour'], ['Specialist call list', 'Slack', 'next day']]],
      order: ['Order placed', [['Save the order', 'Google Sheets', 'now'], ['Confirmation email', 'Gmail', 'now'], ['Stop cart reminders', 'n8n', 'now'], ['Alert the fulfillment team', 'Slack', 'now'], ['Offer the second battery', 'This site', 'now']]],
      upsell_yes: ['Upsell accepted', [['Add item to the order', 'Google Sheets', 'now'], ['Updated receipt', 'Gmail', 'now'], ['Update the packing list', 'Slack', 'now']]],
      upsell_no: ['Upsell declined', [['Tag: declined upsell', 'Google Sheets', 'now'], ['Offer the travel bag', 'This site', 'now'], ['Accessory email', 'Gmail', 'day 14']]],
      downsell_yes: ['Downsell accepted', [['Add item to the order', 'Google Sheets', 'now'], ['Updated receipt', 'Gmail', 'now'], ['Update the packing list', 'Slack', 'now']]],
      downsell_no: ['Downsell declined', [['Finish the order as is', 'Google Sheets', 'now'], ['Setup guide email', 'Gmail', 'now'], ['Check-in call task', 'Task board', 'day 7'], ['Review request', 'Gmail', 'day 21']]]
    },
    roofing: {
      lead: ['Free inspection requested', [['Save the lead', 'Google Sheets', 'now'], ['Confirmation email', 'Gmail', 'now'], ['Text Alex the ZIP and issue', 'SMS', 'now'], ['Call-back task', 'Task board', '15 minutes'], ['Follow-up if not booked', 'Gmail', 'day 2']]],
      checkout_start: ['Booking opened', [['Save contact', 'Google Sheets', 'now'], ['Wait for the booking', 'n8n', '1 hour'], ['Reminder if not booked', 'Gmail', '1 hour'], ['Office call list', 'Slack', 'next day']]],
      order: ['Tune-up booked', [['Save the booking', 'Google Sheets', 'now'], ['Add the visit', 'Google Calendar', 'now'], ['Confirmation email', 'Gmail', 'now'], ['Alert the crew', 'Slack', 'now'], ['Offer the care plan', 'This site', 'now']]],
      upsell_yes: ['Care plan added', [['Add plan to the customer', 'Google Sheets', 'now'], ['Plan welcome email', 'Gmail', 'now'], ['Schedule the second visit', 'Google Calendar', '6 months']]],
      upsell_no: ['Care plan declined', [['Tag: declined plan', 'Google Sheets', 'now'], ['Offer the vent check', 'This site', 'now'], ['Offer the plan again', 'Gmail', 'after visit']]],
      downsell_yes: ['Vent check added', [['Add it to the visit', 'Google Calendar', 'now'], ['Updated receipt', 'Gmail', 'now'], ['Tell the crew', 'Slack', 'now']]],
      downsell_no: ['Booking finished', [['Finish the booking as is', 'Google Sheets', 'now'], ['Reminder the day before', 'Gmail', 'day before'], ['Photo report', 'Gmail', 'after visit'], ['Review request', 'Gmail', '2 days after']]]
    }
  };

  /* Demo analytics waits for the visitor's choice in the cookie banner (shared/consent.js).
     No choice yet: the click waits in this tab. Rejected: nothing is counted or sent. */
  function consent() { var c = get('demo_consent', null); return c ? !!c.a : null; }
  function track(brand, type, data) {
    var e = Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ts: Date.now(), brand: brand, type: type }, data || {});
    var c = consent();
    if (c === null) { var q = sget('demo_q') || []; q.push(e); sset('demo_q', q.slice(-30)); return e; }
    if (c) record(e);
    return e;
  }
  function record(e) {
    var list = get(EV, []); list.push(e); if (list.length > 400) list = list.slice(-400); set(EV, list);
    var url = get(N8N, '');
    if (url && FLOWS[e.brand] && FLOWS[e.brand][e.type]) {
      /* Only demo fields go out: never the name, email or address typed in a form. */
      try { fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, body: new URLSearchParams({ brand: e.brand, type: e.type, item: e.item || '', value: String(e.value || 0), eventId: e.id }) }).catch(function () {}); } catch (x) {}
    }
  }
  function sget(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (x) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (x) {} }
  function consentChanged(a) { var q = sget('demo_q') || []; sset('demo_q', []); if (a) q.forEach(record); }
  /* Track, then show the strip on the next page */
  function go(brand, type, data, href) { track(brand, type, data); try { sessionStorage.setItem(PEND, JSON.stringify([brand, type])); } catch (e) { mem[PEND] = [brand, type]; } location.href = href; }

  function strip(brand, type) {
    var f = FLOWS[brand] && FLOWS[brand][type]; if (!f) return;
    var old = document.getElementById('dm-strip'); if (old) old.remove();
    if (!document.getElementById('dm-css')) {
      var s = document.createElement('style'); s.id = 'dm-css';
      s.textContent = '#dm-strip{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#15181b;color:#fff;font:500 14px/1.35 inherit;box-shadow:0 -6px 24px rgba(0,0,0,.18)}#dm-strip *{box-sizing:border-box}' +
        '.dm-in{display:flex;align-items:center;gap:20px;max-width:1400px;margin:auto;padding:12px 24px}.dm-t{flex:0 0 190px}.dm-t b{display:block;font-size:15px}.dm-t span{color:#aab2b9;font-size:13px}' +
        '.dm-s{display:flex;gap:26px;overflow-x:auto;flex:1;list-style:none;margin:0;padding:3px;scrollbar-width:none}.dm-s li{position:relative;flex:1 0 158px;background:#23282d;border:1px solid #363d44;border-radius:8px;padding:8px 12px;transition:border-color .3s,background .3s}' +
        '.dm-s li:not(:last-child):after{content:"";position:absolute;right:-27px;top:50%;width:26px;height:2px;background:#4a525a}.dm-s b{display:block;font-size:14px}.dm-s span{color:#aab2b9;font-size:13px}.dm-s li.on{border-color:#5dd39e;background:#1d3129}.dm-s li.on:not(:last-child):after{background:#5dd39e}.dm-s li.later.on{border-color:#e0b84c;background:#332c1b}' +
        '.dm-a{display:flex;flex-direction:column;gap:4px;flex:none;align-items:flex-end}.dm-a a,.dm-a button{font:inherit;font-size:14px;color:#fff;background:none;border:0;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:5px 0}' +
        '@media(max-width:820px){.dm-in{flex-wrap:wrap;gap:8px 16px;padding:10px 16px}.dm-t{flex:1}.dm-s{order:3;flex:1 0 100%}.dm-a{flex-direction:row;gap:14px}.dm-a a,.dm-a button{min-height:44px;display:inline-flex;align-items:center}}@media(prefers-reduced-motion:reduce){.dm-s li{transition:none}}';
      document.head.appendChild(s);
    }
    var d = document.createElement('aside'); d.id = 'dm-strip'; d.setAttribute('aria-label', 'What happens behind the scenes');
    d.innerHTML = '<div class="dm-in"><div class="dm-t"><b>' + f[0] + '</b><span>What n8n does next (simulated)</span></div><ol class="dm-s">' +
      f[1].map(function (x) { return '<li class="' + (x[2] === 'now' ? '' : 'later') + '"><b>' + x[0] + '</b><span>' + x[1] + ', ' + x[2] + '</span></li>'; }).join('') +
      '</ol><div class="dm-a"><a href="../board/index.html" target="board">See the board</a><button type="button">Hide</button></div></div>';
    document.body.appendChild(d);
    var pad = function () { document.body.style.paddingBottom = d.isConnected ? d.offsetHeight + 'px' : ''; }; pad(); addEventListener('resize', pad);
    d.querySelector('button').onclick = function () { d.remove(); pad(); };
    var li = d.querySelectorAll('li'), rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    li.forEach(function (el, i) { if (rm) el.classList.add('on'); else setTimeout(function () { el.classList.add('on'); }, 350 + i * 450); });
  }
  function flush() { var p; try { p = JSON.parse(sessionStorage.getItem(PEND)); sessionStorage.removeItem(PEND); } catch (e) { p = mem[PEND]; } if (p) strip(p[0], p[1]); }

  function order(brand, v) { var k = 'demo_order_' + brand; if (v !== undefined) set(k, v); return get(k, null); }
  /* A picture that cannot load becomes a plain labelled panel, never a broken icon */
  document.addEventListener('error', function (e) {
    var i = e.target; if (!i || i.tagName !== 'IMG' || i.dataset.f) return; i.dataset.f = 1;
    i.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect width="600" height="600" fill="#e6e9ea"/></svg>');
  }, true);

  window.Demo = { track: track, consentChanged: consentChanged, consent: consent, go: go, strip: strip, flush: flush, order: order, events: function () { return get(EV, []); },
    reset: function () { [EV, 'demo_order_forcemech', 'demo_order_roofing', 'demo_social', 'demo_cart', 'demo_consent'].forEach(function (k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }); try { ['fm_sale_seen', 'ag_deal_seen', 'demo_q'].forEach(function (k) { sessionStorage.removeItem(k); }); } catch (e) {} },
    get: get, set: set, N8N: N8N, FLOWS: FLOWS,
    money: function (n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); } };
})();
