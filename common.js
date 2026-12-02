/*!
 * 安誠生命禮儀有限公司 — 全站共用 common.js
 * 管理：頂部導覽列 / 頁尾 / 手機版底部懸浮撥號列 / 右下角 ▲ TOP / 列印防呆 safePrintPage()
 *
 * 用法（每個頁面）：
 *   <div id="global-header"></div>
 *   ……頁面內容……
 *   <div id="global-footer"></div>
 *   <div id="global-mobile-bar"></div>
 *   <script src="common.js"></script>      ← 放在 </body> 之前
 */
(function () {
  'use strict';
  if (window.__acCommonLoaded) return;
  window.__acCommonLoaded = true;

  /* ========== 1. 共用資料（要改電話、連結，只改這裡） ========== */
  var CFG = {
    line: 'https://lin.ee/XWiZpny',
    tel1: '0901227892',
    tel2: '0905121292',
    servicesHub: 'services.html',
    services: [
      ['chinese.html', '中式服務流程'],
      ['western.html', '西式追思流程'],
      ['burial.html', '火葬／土葬／環保葬'],
      ['memorial.html', '百日・對年・三年與合爐'],
      ['fees.html', '公立殯葬規費參考'],
      ['calculator.html', '治喪費用試算'],
      ['handbook.html', '治喪安心手札']
    ],
    footerLinks: [
      ['chinese.html', '中式服務流程'],
      ['western.html', '西式追思流程'],
      ['burial.html', '火葬／土葬／環保葬'],
      ['memorial.html', '百日・對年・三年與合爐'],
      ['incense.html', '金誠金香舖']
    ]
  };

  /* ========== 2. 全站統一 LINE Logo（白色實心對話框＋深色 LINE 字樣） ========== */
  var LINE_LOGO =
    '<svg class="ac-line-logo" viewBox="0 0 32 28" aria-hidden="true" focusable="false">' +
    '<ellipse cx="16" cy="12.5" rx="14.5" ry="11" fill="#fff"/>' +
    '<path d="M9.5 20.5 L8 27 L16.5 22.5 Z" fill="#fff"/>' +
    '<text x="16" y="15.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" ' +
    'font-size="8.6" font-weight="900" letter-spacing="-.2" fill="#1f4d39">LINE</text></svg>';

  /* ========== 3. 目前頁面偵測 ========== */
  function currentFile() {
    var p = location.pathname.split('/').pop() || '';
    try { p = decodeURIComponent(p); } catch (e) {}
    p = p.toLowerCase();
    if (!p) p = 'index.html';
    if (p.indexOf('.') === -1) p += '.html';
    return p;
  }

  /* ========== 4. HTML 範本 ========== */
  function headerHTML() {
    var sub = CFG.services.map(function (s) {
      return '<li><a href="' + s[0] + '">' + s[1] + '</a></li>';
    }).join('');
    return '' +
      '<header>' +
        '<div class="container nav">' +
          '<a class="brand" href="index.html">安誠生命禮儀</a>' +
          '<button class="burger" id="burger" type="button" aria-label="開啟選單" aria-expanded="false" aria-controls="menu">' +
            '<span></span><span></span><span></span></button>' +
          '<ul class="menu" id="menu">' +
            '<li><a href="about.html">關於安誠</a></li>' +
            '<li class="has-sub">' +
              '<div class="sub-head">' +
                '<a class="sub-link" href="' + CFG.servicesHub + '">禮儀服務</a>' +
                '<button class="sub-toggle" type="button" aria-expanded="false" aria-haspopup="true" aria-label="展開禮儀服務選單"><i class="caret"></i></button>' +
              '</div>' +
              '<ul class="sub">' + sub + '</ul>' +
            '</li>' +
            '<li><a href="incense.html">金誠金香舖</a></li>' +
            '<li><a href="contact.html">聯絡我們</a></li>' +
            '<li><a class="nav-cta" href="' + CFG.line + '" target="_blank" rel="noopener noreferrer">' +
              LINE_LOGO + '<span>LINE 線上諮詢</span></a></li>' +
          '</ul>' +
        '</div>' +
      '</header>';
  }

  function footerHTML() {
    var links = CFG.footerLinks.map(function (s) {
      return '<a href="' + s[0] + '">' + s[1] + '</a>';
    }).join('');
    return '' +
      '<footer>' +
        '<div class="container">' +
          '<div class="fb">安誠生命禮儀</div>' +
          '<nav aria-label="頁尾導覽">' + links + '</nav>' +
          '<div class="legal">' +
            '<div><span>安誠生命禮儀有限公司</span><i>｜</i><span>統一編號：62075429</span><i>｜</i><span>殯葬服務業許可字號：新北府民殯字第1155116134號</span></div>' +
            '<div><span>營業地址：台北市大同區延平北路四段69號</span><i>｜</i><span>24H 服務專線：0901-227-892 林先生 / 0905-121-292 林小姐</span></div>' +
          '</div>' +
          '<p>© 安誠生命禮儀有限公司 All Rights Reserved.</p>' +
        '</div>' +
      '</footer>';
  }

  function mobileBarHTML() {
    return '' +
      '<nav class="float-bar" aria-label="快速聯絡">' +
        '<a class="f1" href="tel:' + CFG.tel1 + '">☎<span>撥打林先生</span></a>' +
        '<a class="f2" href="tel:' + CFG.tel2 + '">☎<span>撥打林小姐</span></a>' +
        '<a class="f3" href="' + CFG.line + '" target="_blank" rel="noopener noreferrer">' +
          LINE_LOGO + '<span>LINE 諮詢</span></a>' +
      '</nav>';
  }

  /* ========== 5. CSS（全部限定在三個容器內，不會干擾頁面其他樣式） ========== */
  function scope(pre, rules) {
    return rules.map(function (r) {
      var sel = r[0].split(',').map(function (s) { return pre + ' ' + s.trim(); }).join(',');
      return sel + '{' + r[1] + '}';
    }).join('');
  }

  function buildCSS() {
    var H = '#global-header', F = '#global-footer', B = '#global-mobile-bar';
    var css = '';

    /* 色彩變數（限定於三個容器，不依賴頁面的 :root） */
    css += H + ',' + F + ',' + B + '{' +
      '--navy:#24303C;--navy-deep:#1a232d;--cream:#F8F7F4;--gold:#B59865;--gold-soft:#d9c9a6;' +
      '--green:#2D6A4F;--green-deep:#25583f;' +
      '--sans:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}';

    /* ---- Header：桌機版 ---- */
    css += scope(H, [
      ['header', 'position:fixed;top:0;left:0;right:0;z-index:100;height:72px;background:rgba(36,48,60,.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1px solid rgba(181,152,101,.25)'],
      ['.container', 'width:min(1160px,92%);margin:0 auto'],
      ['.nav', 'height:100%;display:flex;align-items:center;justify-content:space-between'],
      ['.brand', 'color:#fff;font-size:1.3rem;letter-spacing:.2em;font-weight:600;display:flex;align-items:center;gap:10px;white-space:nowrap;text-decoration:none'],
      ['.brand::before', 'content:"";width:8px;height:8px;border-radius:50%;background:var(--gold)'],
      ['.menu', 'white-space:nowrap;display:flex;align-items:center;gap:30px;list-style:none;font-family:var(--sans);margin:0;padding:0'],
      ['.menu>li', 'position:relative;display:flex;align-items:center'],
      ['.menu a,.menu .sub-toggle', 'color:#e8e4da;font-size:.96rem;letter-spacing:.1em;position:relative;padding:4px 0;transition:.3s;background:none;border:0;cursor:pointer;font-family:inherit;text-decoration:none;display:inline-flex;align-items:center;line-height:1.4'],
      ['.menu>li>a:not(.nav-cta)::after,.menu .sub-link::after', 'content:"";position:absolute;left:0;bottom:-2px;width:0;height:1px;background:var(--gold);transition:.3s'],
      ['.menu>li>a:not(.nav-cta):hover,.has-sub:hover .sub-link,.has-sub:focus-within .sub-link,.has-sub:hover .sub-toggle', 'color:var(--gold-soft)'],
      ['.menu>li>a:not(.nav-cta):hover::after,.has-sub:hover .sub-link::after', 'width:100%'],
      /* 目前所在頁面（active） */
      ['.menu a.current,.menu .sub-link.current,.menu .sub a.current,.menu .sub-toggle.current', 'color:var(--gold-soft)'],
      ['.menu>li>a.current::after,.menu .sub-link.current::after', 'width:100%'],
      /* 禮儀服務：文字連結 + 箭頭 */
      ['.sub-head', 'display:inline-flex;align-items:center'],
      ['.menu .sub-toggle', 'padding:4px 0 4px 8px'],
      ['.sub-toggle .caret', 'margin-left:0'],
      ['.caret', 'display:block;width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:.3s'],
      ['.sub', 'list-style:none;margin:0;position:absolute;top:100%;left:50%;transform:translate(-50%,8px);min-width:240px;background:var(--navy);border:1px solid rgba(181,152,101,.4);border-radius:12px;padding:10px 0;opacity:0;visibility:hidden;transition:.3s;box-shadow:0 16px 36px rgba(0,0,0,.28)'],
      ['.sub::before', 'content:"";position:absolute;top:-14px;left:0;right:0;height:14px'],
      ['.menu .sub a', 'display:block;padding:11px 24px;font-size:.93rem;white-space:nowrap'],
      ['.menu .sub a:hover', 'background:rgba(181,152,101,.14);color:var(--gold-soft)'],
      ['.has-sub:hover .sub,.has-sub.open .sub,.has-sub:focus-within .sub', 'opacity:1;visibility:visible;transform:translate(-50%,0)'],
      ['.has-sub:hover .caret,.has-sub.open .caret', 'transform:rotate(225deg) translateY(-2px)'],
      /* LINE 按鈕 */
      ['.menu a.nav-cta', 'display:inline-flex;align-items:center;gap:8px;background:var(--green);color:#fff!important;border:1px solid var(--gold);padding:10px 22px;border-radius:999px;font-size:.9rem;letter-spacing:.05em;line-height:1.4'],
      ['.menu a.nav-cta svg', 'width:22px;height:19px;flex:none'],
      ['.menu a.nav-cta:hover', 'background:var(--green-deep);border-color:#c9ad7c;box-shadow:0 0 0 3px rgba(181,152,101,.2),0 6px 18px rgba(45,106,79,.5)'],
      /* 漢堡鈕 */
      ['.burger', 'display:none;width:44px;height:44px;background:none;border:0;cursor:pointer;position:relative'],
      ['.burger span', 'position:absolute;left:10px;right:10px;height:2px;background:#fff;transition:.3s'],
      ['.burger span:nth-child(1)', 'top:15px'],
      ['.burger span:nth-child(2)', 'top:21px'],
      ['.burger span:nth-child(3)', 'top:27px'],
      ['.burger.open span:nth-child(1)', 'top:21px;transform:rotate(45deg)'],
      ['.burger.open span:nth-child(2)', 'opacity:0'],
      ['.burger.open span:nth-child(3)', 'top:21px;transform:rotate(-45deg)']
    ]);

    css += '@media (max-width:1100px){' + scope(H, [
      ['.menu', 'gap:18px'],
      ['.menu a,.menu .sub-toggle', 'font-size:.9rem;letter-spacing:.05em']
    ]) + '}';

    /* ---- Header：手機版（漢堡選單，四個主選項等寬置中） ---- */
    css += '@media (max-width:960px){' + scope(H, [
      ['.burger', 'display:block'],
      ['.menu', 'white-space:normal;position:fixed;top:72px;left:0;right:0;background:var(--navy);flex-direction:column;align-items:center;gap:0;padding:6px 0 22px;max-height:0;overflow:hidden;opacity:0;visibility:hidden;transition:.4s ease;border-bottom:1px solid rgba(181,152,101,.3)'],
      ['.menu.open', 'max-height:calc(100vh - 72px);overflow-y:auto;opacity:1;visibility:visible'],
      ['.menu>li', 'display:block;width:80%;max-width:300px;text-align:center;border-bottom:1px solid rgba(181,152,101,.22)'],
      ['.menu>li:last-child', 'border-bottom:0;padding-top:14px'],
      ['.menu>li>a:not(.nav-cta),.menu .sub-link', 'display:flex;justify-content:center;width:100%;padding:16px 0;font-size:1.05rem'],
      ['.menu>li>a:not(.nav-cta)::after,.menu .sub-link::after', 'display:none'],
      ['.sub-head', 'display:flex;justify-content:center;width:100%;position:relative'],
      ['.menu .sub-toggle', 'position:absolute;right:0;top:0;bottom:0;width:52px;padding:0;justify-content:center;font-size:1.05rem'],
      ['.has-sub:hover .caret', 'transform:rotate(45deg) translateY(-2px)'],
      ['.has-sub.open .caret', 'transform:rotate(225deg) translateY(-2px)'],
      ['.sub', 'position:static;transform:none;opacity:1;visibility:visible;min-width:0;max-height:0;overflow:hidden;padding:0;border:0;border-radius:0;box-shadow:none;background:rgba(0,0,0,.18);transition:max-height .4s ease'],
      ['.sub::before', 'display:none'],
      ['.has-sub:hover .sub,.has-sub:focus-within .sub', 'transform:none'],
      ['.has-sub.open .sub', 'max-height:460px;padding:6px 0;transform:none'],
      ['.menu .sub a', 'padding:13px 0;font-size:.98rem;color:#d6d2c6;white-space:normal'],
      ['.menu a.nav-cta', 'width:100%;padding:12px 28px;justify-content:center']
    ]) + '}';

    /* ---- Footer ---- */
    css += scope(F, [
      ['footer', 'background:var(--navy-deep);color:#98a1ab;text-align:center;padding:34px 0;font-family:var(--sans);font-size:.88rem;letter-spacing:.04em'],
      ['.container', 'width:min(1160px,92%);margin:0 auto'],
      ['.fb', 'color:#e8e4da;font-family:"Noto Serif TC",serif;font-size:1.1rem;letter-spacing:.2em;margin-bottom:6px'],
      ['nav', 'margin:10px 0 12px;display:flex;flex-wrap:wrap;gap:6px 22px;justify-content:center'],
      ['nav a', 'color:inherit;text-decoration:none;transition:.3s'],
      ['nav a:hover', 'color:var(--gold-soft)'],
      ['.legal', 'border-top:1px solid rgba(181,152,101,.35);margin-top:18px;padding-top:18px;margin-bottom:14px;color:#e8e4da;line-height:2'],
      ['.legal i', 'font-style:normal'],
      ['p', 'margin:0']
    ]);
    css += '@media (max-width:700px){' + scope(F, [
      ['.legal i', 'display:none'],
      ['.legal span', 'display:block']
    ]) + '}';

    /* ---- 手機版底部懸浮撥號列 ---- */
    css += scope(B, [['.float-bar', 'display:none']]);
    css += '@media (max-width:960px){' +
      'body.has-mobile-bar{padding-bottom:calc(76px + env(safe-area-inset-bottom))}' +
      scope(B, [
        ['.float-bar', 'display:grid;grid-template-columns:1fr 1fr 1fr;position:fixed;left:0;right:0;bottom:0;z-index:99;background:var(--navy-deep);border-top:1px solid rgba(181,152,101,.5);padding:8px 8px calc(8px + env(safe-area-inset-bottom));gap:8px;box-shadow:0 -6px 24px rgba(0,0,0,.2)'],
        ['.float-bar a', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 4px;border-radius:10px;color:#fff;font-family:var(--sans);font-size:.82rem;letter-spacing:.04em;font-weight:500;text-decoration:none;line-height:1.3'],
        ['.float-bar .f1,.float-bar .f2', 'background:var(--gold)'],
        ['.float-bar .f3', 'background:var(--green);box-shadow:inset 0 0 0 1px var(--gold)'],
        ['.float-bar svg', 'width:22px;height:19px']
      ]) + '}';

    /* ---- 內文中的 LINE Logo ---- */
    css += '.ac-line-logo{width:22px;height:19px;flex:none;display:inline-block;vertical-align:middle}';

    /* ---- 右下角 ▲ TOP ---- */
    css += '#ac-top{position:fixed;right:28px;bottom:28px;z-index:98;width:52px;height:52px;border-radius:50%;' +
      'background:#24303C;color:#fff;border:1px solid #B59865;cursor:pointer;display:flex;flex-direction:column;' +
      'align-items:center;justify-content:center;gap:1px;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;' +
      'font-size:.62rem;line-height:1.05;letter-spacing:.04em;padding:0;box-shadow:0 6px 18px rgba(0,0,0,.25);' +
      'opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .35s ease,transform .35s ease,visibility .35s,background .3s,color .3s}' +
      '#ac-top.show{opacity:1;visibility:visible;transform:translateY(0)}' +
      '#ac-top:hover{background:#B59865;color:#24303C}' +
      '#ac-top span:first-child{font-size:.7rem}' +
      '@media (max-width:960px){#ac-top{right:16px;bottom:calc(85px + env(safe-area-inset-bottom))}}';

    /* ---- 列印防呆提示視窗 ---- */
    css += '#ac-modal{position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;background:rgba(26,35,45,.62);padding:20px}' +
      '#ac-modal.on{display:flex}' +
      '#ac-modal .ac-box{background:#F8F7F4;color:#24303C;border:1px solid #B59865;border-radius:14px;max-width:420px;width:100%;padding:28px 26px 22px;' +
      'text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35);font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}' +
      '#ac-modal h3{font-size:1.1rem;letter-spacing:.12em;margin:0 0 12px}' +
      '#ac-modal p{font-size:.96rem;line-height:1.9;margin:0 0 20px;color:#44505c}' +
      '#ac-modal button{background:#24303C;color:#fff;border:1px solid #B59865;border-radius:999px;padding:10px 32px;font-size:.95rem;letter-spacing:.08em;cursor:pointer;font-family:inherit}' +
      '#ac-modal button:hover{background:#B59865;color:#24303C}';

    /* ---- 列印時不輸出共用元件 ---- */
    css += '@media print{#ac-top,#ac-modal{display:none!important}}';

    return css;
  }

  /* ========== 6. 列印防呆：safePrintPage() ========== */
  function isInAppBrowser() {
    var ua = navigator.userAgent || '';
    return /\bLine\//i.test(ua) || /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(ua) || /Instagram/i.test(ua);
  }

  function showPrintTip() {
    var m = document.getElementById('ac-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'ac-modal';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="ac-box"><h3>溫馨提醒</h3>' +
        '<p>請點選瀏覽器右上角（或右下角）選單，選擇『以預設瀏覽器（Safari / Chrome）開啟』即可連線印表機或儲存為 PDF</p>' +
        '<button type="button">我知道了</button></div>';
      document.body.appendChild(m);
      m.addEventListener('click', function (e) {
        if (e.target === m || e.target.tagName === 'BUTTON') m.classList.remove('on');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') m.classList.remove('on');
      });
    }
    m.classList.add('on');
  }

  window.safePrintPage = function () {
    if (isInAppBrowser()) { showPrintTip(); return; }
    window.print();
  };

  /* ========== 7. 初始化 ========== */
  function mount(id, html, where) {
    var el = document.getElementById(id);
    if (!el) {                       // 頁面沒放容器時，自動建立
      el = document.createElement('div');
      el.id = id;
      if (where === 'top') document.body.insertBefore(el, document.body.firstChild);
      else document.body.appendChild(el);
    }
    if (!el.getAttribute('data-ac-ready')) {
      el.innerHTML = html;
      el.setAttribute('data-ac-ready', '1');
    }
    return el;
  }

  function markActive(root) {
    var file = currentFile();
    var isService = CFG.services.some(function (s) { return s[0] === file; }) || file === CFG.servicesHub;
    root.querySelectorAll('.menu a[href]').forEach(function (a) {
      var href = (a.getAttribute('href') || '').toLowerCase();
      if (href === file && !a.classList.contains('nav-cta')) {
        a.classList.add('current');
        a.setAttribute('aria-current', 'page');
      }
    });
    if (isService) {
      var sl = root.querySelector('.sub-link'), st = root.querySelector('.sub-toggle');
      if (sl) sl.classList.add('current');
      if (st) st.classList.add('current');
    }
  }

  function bindHeader(root) {
    var burger = root.querySelector('#burger'),
        menu = root.querySelector('#menu'),
        sub = root.querySelector('.has-sub'),
        subBtn = root.querySelector('.sub-toggle');
    if (!burger || !menu || !sub || !subBtn) return;

    function closeSub() { sub.classList.remove('open'); subBtn.setAttribute('aria-expanded', 'false'); }
    function closeAll() {
      burger.classList.remove('open'); menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', '開啟選單');
      closeSub();
    }
    burger.addEventListener('click', function () {
      var opened = menu.classList.toggle('open');
      burger.classList.toggle('open', opened);
      burger.setAttribute('aria-expanded', String(opened));
      burger.setAttribute('aria-label', opened ? '關閉選單' : '開啟選單');
    });
    subBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var opened = sub.classList.toggle('open');
      subBtn.setAttribute('aria-expanded', String(opened));
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeAll); });
    document.addEventListener('click', function (e) { if (!sub.contains(e.target)) closeSub(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) closeAll(); });
  }

  function unifyLineLogos() {
    /* 把頁面內文中所有 LINE 連結按鈕的舊圖示，換成標準 LINE Logo */
    document.querySelectorAll('a[href*="lin.ee"], a.btn-line').forEach(function (a) {
      if (a.closest('#global-header') || a.closest('#global-mobile-bar')) return;
      var svg = a.querySelector('svg');
      if (svg && !svg.classList.contains('ac-line-logo')) {
        var tmp = document.createElement('span');
        tmp.innerHTML = LINE_LOGO;
        svg.parentNode.replaceChild(tmp.firstChild, svg);
      }
    });
  }

  function initTop() {
    if (document.getElementById('ac-top')) return;
    var b = document.createElement('button');
    b.id = 'ac-top';
    b.type = 'button';
    b.setAttribute('aria-label', '回到頁面頂端');
    b.innerHTML = '<span>▲</span><span>TOP</span>';
    document.body.appendChild(b);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function toggle() { b.classList.toggle('show', (window.pageYOffset || document.documentElement.scrollTop) > 300); }
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
    b.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  function init() {
    if (init.done) return;
    init.done = true;

    var st = document.createElement('style');
    st.id = 'ac-common-css';
    st.textContent = buildCSS();
    document.head.appendChild(st);

    var h = mount('global-header', headerHTML(), 'top');
    mount('global-footer', footerHTML());
    mount('global-mobile-bar', mobileBarHTML());
    document.body.classList.add('has-mobile-bar');

    markActive(h);
    bindHeader(h);
    unifyLineLogos();
    initTop();

    /* 可選：任何帶 data-print 的按鈕，自動套用列印防呆 */
    document.querySelectorAll('[data-print]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); window.safePrintPage(); });
    });
  }

  /* 腳本放在 </body> 前時，容器已存在，立即執行（確保後面頁面自己的 script 找得到 #burger 等元素） */
  if (document.getElementById('global-header') || document.readyState !== 'loading') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
