/* „Otwórz w aplikacji”: widoczny pasek na iPhonie i iPadzie w każdej przeglądarce (Safari, Chrome, Firefox…).
   Link prowadzi do App Store: gdy aplikacja jest zainstalowana, App Store pokazuje przycisk „Otwórz”, gdy nie, „Pobierz”.
   Android: pasek pojawi się, gdy aplikacja będzie w Google Play (ustaw ANDROID na link do sklepu). */
(function () {
  var IOS = 'https://apps.apple.com/pl/app/lek-na-blach%C4%99/id6841696525', ANDROID = '';
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), and = /Android/.test(ua);
  var href = ios ? IOS : (and && ANDROID) ? ANDROID : '';
  if (!href || sessionStorage.getItem('lnb_open_x')) return;
  var top = !!document.getElementById('tabs'); // w aplikacji webowej dół zajmują zakładki
  var s = document.createElement('style');
  s.textContent = '.oapp{position:fixed;left:12px;right:12px;' + (top ? 'top:calc(8px + env(safe-area-inset-top))' : 'bottom:calc(12px + env(safe-area-inset-bottom))') + ';z-index:60;display:flex;align-items:center;gap:12px;padding:10px 10px 10px 12px;background:rgba(22,39,63,.96);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid #27406A;border-radius:18px;box-shadow:0 14px 40px -12px rgba(0,0,0,.6);font:500 14px/1.3 Inter,-apple-system,sans-serif;color:#EEF4FC}' +
    '.oapp img{width:36px;height:36px;border-radius:10px;flex:none}.oapp div{flex:1;min-width:0}.oapp b,.oapp span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.oapp b{font-weight:700;color:#fff}.oapp span{color:#9DB2CC;font-size:12.5px}' +
    '.oapp a{flex:1;text-align:center;font-size:15px;background:#2B6BE0;color:#fff;text-decoration:none;font-weight:700;padding:10px 12px;border-radius:12px;white-space:nowrap}.oapp button{flex:none;background:none;border:0;color:#9DB2CC;font-size:20px;line-height:1;padding:6px;cursor:pointer}' +
    (top ? 'body{padding-top:72px}' : 'body{padding-bottom:84px}');
  document.head.appendChild(s);
  var d = document.createElement('div'); d.className = 'oapp'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Aplikacja LEK Na Blachę');
  d.innerHTML = '<img src="img/logo.png" alt=""><a href="' + href + '">Otwórz w aplikacji</a><button type="button" aria-label="Zamknij">×</button>';
  d.querySelector('button').onclick = function () { d.remove(); s.remove(); sessionStorage.setItem('lnb_open_x', '1'); };
  (document.body ? Promise.resolve() : new Promise(function (r) { document.addEventListener('DOMContentLoaded', r); })).then(function () { document.body.appendChild(d); });
})();
