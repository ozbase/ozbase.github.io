/* OZbase public-page analytics. No query strings, fragments or form contents. */
(function () {
  'use strict';
  var host = location.hostname;
  var group = host === 'ozbase.github.io' ? 'main' :
    host === 'ozbase-store.pages.dev' ? 'store' :
    host === 'ozbase-credit-guide-test-20261202.sunsethouse128.chatgpt.site' ? 'credit-guide' : '';
  if (!group || /(?:checkout|purchase-complete)(?:\.html)?\/?$/.test(location.pathname)) return;
  function cleanPath(path) {
    path = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/+$/, '');
    return path || '/';
  }
  var path = cleanPath(location.pathname);
  var prefix = group === 'main' ? '' : '/' + group;
  function safeReferrer() {
    if (!document.referrer) return '';
    try { var ref = new URL(document.referrer); return ref.origin + ref.pathname; } catch (_) { return ''; }
  }
  window.goatcounter = {
    path: function () { return prefix + (path === '/' && prefix ? '' : path); },
    referrer: safeReferrer(),
    no_onload: true
  };
  document.addEventListener('click', function (event) {
    var anchor = event.target.closest && event.target.closest('a[href]');
    if (!anchor || event.button > 0) return;
    var url;
    try { url = new URL(anchor.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin && !(url.hostname === 'github.com' && url.pathname.indexOf('/ozbase/') === 0 && url.pathname.indexOf('/releases/download/') !== -1)) return;
    if (!/\.(zip|exe|msi|msix)$/i.test(url.pathname)) return;
    var file;
    try { file = decodeURIComponent(url.pathname.split('/').pop()); } catch (_) { return; }
    if (!file || /[\x00-\x1f]/.test(file)) return;
    var title = 'DLクリック：' + file;
    var credit = /^OZbase-CreditManager-([\d.]+)(-integration)?-windows\.zip$/i.exec(file);
    if (credit) title = 'クレジット管理 ' + (credit[2] ? '連携版 ' : 'コピペ版 ') + credit[1] + '（DLクリック）';
    if (/^Telayer-/i.test(file)) title = 'Telayer（DLクリック）：' + file;
    if (/^OZbase-8KVault-/i.test(file)) title = 'OZbase 8K Vault（DLクリック）：' + file;
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({path: '/download/' + group + '/' + file, title: title, event: true, no_session: true});
    }
  }, true);
  var script = document.createElement('script');
  script.async = true;
  script.onload = function () {
    var gc = window.goatcounter, original = gc.get_data;
    gc.get_data = function (vars) { var data = original(vars); data.q = ''; return data; };
    if (!('visibilityState' in document) || document.visibilityState === 'visible') gc.count();
    else {
      var visible = function () { if (document.visibilityState !== 'visible') return; document.removeEventListener('visibilitychange', visible); gc.count(); };
      document.addEventListener('visibilitychange', visible);
    }
  };
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute('data-goatcounter', 'https://ozbase.goatcounter.com/count');
  document.head.appendChild(script);
}());
