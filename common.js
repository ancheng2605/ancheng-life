/*!
 * 安誠生命禮儀有限公司 — 全站共用 common.js（長輩友善升級版）
 * 管理：頂部導覽列 / 字級切換 / 頁尾 / 手機版底部懸浮撥號列 / 右下角 ▲ TOP / 列印防呆 safePrintPage() / LINE 家族分享 shareToLineGroup()
 *
 * 用法（每個頁面）：
 *   <div id="global-header"></div>
 *   ……頁面內容……
 *   <div id="global-footer"></div>
 *   <div id="global-mobile-bar"></div>
 *   <script src="common.js"></script>      ← 放在 </body> 之前
 *
 * 分享用法：
 *   shareToLineGroup();                    // 分享目前頁面標題＋網址
 *   shareToLineGroup('試算摘要文字…');     // 分享自訂摘要（會自動附上頁面網址）
 *   <button data-share-line data-share-text="摘要">分享到家族群組</button>   // 也可用 data 屬性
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
      ['funeral-guide.html', '全臺殯葬設施與費用指南'],
      ['calculator.html', '治喪費用試算'],
      ['handbook.html', '治喪安心手札']
    ],
    footerLinks: [
      ['chinese.html', '中式服務流程'],
      ['western.html', '西式追思流程'],
      ['burial.html', '火葬／土葬／環保葬'],
      ['memorial.html', '百日・對年・三年與合爐'],
      ['funeral-guide.html', '全臺殯葬設施與費用指南'],
      ['incense.html', '金誠金香舖']
    ]
  };

  /* ========== 1-1. 字級設定（標準 / 大 / 特大），以 localStorage 跨頁記憶 ========== */
  var FS_KEY = 'ac_font_scale';
  var FS_LEVELS = [
    { label: '標準', value: '100%' },
    { label: '大', value: '115%' },
    { label: '特大', value: '128%' }
  ];
  var fsCurrent = 0;

  function fsRead() {
    try {
      var v = parseInt(localStorage.getItem(FS_KEY), 10);
      return (v >= 0 && v < FS_LEVELS.length) ? v : 0;
    } catch (e) { return 0; }
  }

  function setScale(n, persist) {
    n = (n >= 0 && n < FS_LEVELS.length) ? n : 0;
    fsCurrent = n;
    var root = document.documentElement;
    root.style.fontSize = FS_LEVELS[n].value;
    FS_LEVELS.forEach(function (_, i) { root.classList.remove('ac-fs-' + i); });
    root.classList.add('ac-fs-' + n);
    if (persist) {
      try { localStorage.setItem(FS_KEY, String(n)); } catch (e) {}
    }
    /* 同步介面（容器尚未建立時會自動略過） */
    var btns = document.querySelectorAll('[data-fs]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', String(+btns[i].getAttribute('data-fs') === n));
    }
    var q = document.getElementById('fsQuick');
    if (q) {
      var b = q.querySelector('b');
      if (b) b.textContent = FS_LEVELS[n].label;
      q.setAttribute('aria-label', '切換字級大小（目前：' + FS_LEVELS[n].label + '）');
    }
  }

  /* 腳本一載入就先套用，減少畫面閃動 */
  setScale(fsRead(), false);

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
    var fsBtns = FS_LEVELS.map(function (l, i) {
      return '<button type="button" class="fs-btn" data-fs="' + i + '" aria-pressed="false" aria-label="字級' + l.label + '">' + l.label + '</button>';
    }).join('');
    return '' +
      '<header>' +
        '<div class="container nav">' +
          '<a class="brand" href="index.html">安誠生命禮儀</a>' +
          '<button class="fs-quick" id="fsQuick" type="button" aria-label="切換字級大小（目前：標準）"><span>字級</span><b>標準</b></button>' +
          '<button class="burger" id="burger" type="button" aria-label="開啟選單" aria-expanded="false" aria-controls="menu">' +
            '<span></span><span></span><span></span></button>' +
          '<ul class="menu" id="menu">' +
            '<li><a href="about.html"><span class="nav-label">關於安誠</span></a></li>' +
            '<li class="has-sub">' +
              '<div class="sub-head">' +
                '<a class="sub-link" href="' + CFG.servicesHub + '"><span class="nav-label">禮儀服務</span></a>' +
                '<button class="sub-toggle" type="button" aria-expanded="false" aria-haspopup="true" aria-label="展開禮儀服務選單"><span class="nav-arrow" aria-hidden="true">∨</span></button>' +
              '</div>' +
              '<ul class="sub">' + sub + '</ul>' +
            '</li>' +
            '<li><a href="incense.html"><span class="nav-label">金誠金香舖</span></a></li>' +
            '<li><a href="contact.html"><span class="nav-label">聯絡我們</span></a></li>' +
            '<li class="fs-item">' +
              '<div class="fs-ctl" role="group" aria-label="字級切換（長輩友善）">' +
                '<span class="fs-label">字級</span>' + fsBtns +
              '</div>' +
            '</li>' +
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

  /* ========== 5. CSS（共用元件限定在三個容器內，不會干擾頁面其他樣式） ========== */
  function scope(pre, rules) {
    return rules.map(function (r) {
      var sel = r[0].split(',').map(function (s) { return pre + ' ' + s.trim(); }).join(',');
      return sel + '{' + r[1] + '}';
    }).join('');
  }

  /* 清除下拉選單外層容器、連結與切換按鈕在預設 / hover / active 狀態的底線與 ::after 偽元素 */
  function cleanDropdownUnderlineRules() {
    return [
      [
        '.has-sub,.has-sub:hover,.has-sub:focus-within,.has-sub.open,' +
        '.sub-head,.sub-head:hover,.sub-head:focus-within,' +
        '.sub-link,.sub-link:hover,.sub-link:focus,.sub-link:focus-visible,.sub-link.current,.sub-link.active,' +
        '.sub-toggle,.sub-toggle:hover,.sub-toggle:focus,.sub-toggle:focus-visible,.sub-toggle.current,.sub-toggle.active,' +
        '.nav-arrow,.nav-arrow:hover,.nav-arrow:focus,.nav-arrow.current,.nav-arrow.active',
        'border-bottom:none !important;text-decoration:none !important;box-shadow:none !important'
      ],
      [
        '.has-sub::after,.has-sub:hover::after,.has-sub:focus-within::after,.has-sub.open::after,' +
        '.sub-head::after,.sub-head:hover::after,.sub-head:focus-within::after,' +
        '.sub-link::after,.sub-link:hover::after,.sub-link:focus::after,.sub-link:focus-visible::after,.sub-link.current::after,.sub-link.active::after,' +
        '.sub-toggle::after,.sub-toggle:hover::after,.sub-toggle:focus::after,.sub-toggle:focus-visible::after,.sub-toggle.current::after,.sub-toggle.active::after,' +
        '.nav-arrow::after,.nav-arrow:hover::after,.nav-arrow:focus::after,.nav-arrow.current::after,.nav-arrow.active::after',
        'content:none !important;display:none !important;border-bottom:none !important;background:none !important'
      ]
    ];
  }

  /* 手機版（漢堡選單）規則：字級放大時，改在較寬的螢幕就切換成漢堡選單，避免導覽列擠爆 */
  function mobileHeaderRules() {
    return [
      ['.burger', 'display:block'],
      ['.fs-quick', 'display:inline-flex'],
      ['.menu', 'white-space:normal;position:fixed;top:72px;left:0;right:0;background:var(--navy);flex-direction:column;align-items:center;gap:0;padding:6px 0 22px;max-height:0;overflow:hidden;opacity:0;visibility:hidden;transition:.4s ease;border-bottom:1px solid rgba(181,152,101,.3)'],
      ['.menu.open', 'max-height:calc(100vh - 72px);overflow-y:auto;opacity:1;visibility:visible'],
      ['.menu>li', 'display:block;width:80%;max-width:320px;text-align:center;border-bottom:1px solid rgba(181,152,101,.22)'],
      ['.menu>li:last-child', 'border-bottom:0;padding-top:14px'],
      ['.menu>li>a:not(.nav-cta),.menu .sub-link', 'display:flex;justify-content:center;width:100%;padding:16px 0;font-size:1.05rem;min-height:56px'],
      ['.nav-label::after', 'display:none'],
      ['.sub-head', 'display:flex;justify-content:center;width:100%;position:relative'],
      ['.menu .sub-toggle', 'position:absolute;right:0;top:0;bottom:0;width:56px;padding:0;justify-content:center;font-size:1.05rem'],
      ['.has-sub:hover .nav-arrow', 'transform:none'],
      ['.has-sub.open .nav-arrow', 'transform:rotate(180deg)'],
      ['.sub', 'position:static;transform:none;opacity:1;visibility:visible;min-width:0;max-height:0;overflow:hidden;padding:0;border:0;border-radius:0;box-shadow:none;background:rgba(0,0,0,.18);transition:max-height .4s ease'],
      ['.sub::before', 'display:none'],
      ['.has-sub:hover .sub,.has-sub:focus-within .sub', 'transform:none'],
      ['.has-sub.open .sub', 'max-height:640px;padding:6px 0;transform:none'],
      ['.menu .sub a', 'justify-content:center;padding:13px 0;font-size:.98rem;color:#d6d2c6;white-space:normal;min-height:52px'],
      ['.menu>li.fs-item', 'padding:12px 0'],
      ['.fs-ctl', 'display:flex;width:100%'],
      ['.fs-label', 'display:inline-flex;flex:none;padding:0 12px 0 16px;font-size:.9rem'],
      ['.menu .fs-btn', 'flex:1;min-height:52px;font-size:1rem'],
      ['.menu a.nav-cta', 'width:100%;padding:12px 28px;justify-content:center;min-height:54px']
    ].concat(cleanDropdownUnderlineRules());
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
      ['.nav', 'height:100%;display:flex;align-items:center;justify-content:space-between;gap:12px'],
      ['.brand', 'color:#fff;font-size:1.3rem;letter-spacing:.2em;font-weight:600;display:flex;align-items:center;gap:10px;white-space:nowrap;text-decoration:none'],
      ['.brand::before', 'content:"";width:8px;height:8px;border-radius:50%;background:var(--gold)'],
      ['.menu', 'white-space:nowrap;display:flex;align-items:center;gap:26px;list-style:none;font-family:var(--sans);margin:0;padding:0'],
      ['.menu>li', 'position:relative;display:flex;align-items:center'],
      /* 導覽項目：文字與箭頭同一水平線（inline-flex + align-items:center + gap:4px） */
      ['.menu a,.menu .sub-toggle', 'display:inline-flex;align-items:center;gap:4px;color:#e8e4da;font-size:.96rem;letter-spacing:.1em;position:relative;padding:4px 0;min-height:48px;line-height:1.4;transition:.3s;background:none;border:0;cursor:pointer;font-family:inherit;text-decoration:none'],
      /* 底線只畫在文字標籤（.nav-label）下方，不含右側箭頭 */
      ['.nav-label', 'position:relative;display:inline-block;line-height:1.4'],
      ['.nav-label::after', 'content:"";position:absolute;left:0;bottom:-3px;width:0;height:2px;background:var(--gold);transition:.3s'],
      ['.menu a:hover .nav-label::after,.menu a:focus-visible .nav-label::after,.menu a.current .nav-label::after,.has-sub:hover .nav-label::after,.has-sub:focus-within .nav-label::after,.has-sub.open .nav-label::after', 'width:100%'],
      ['.menu>li>a:not(.nav-cta):hover,.has-sub:hover .sub-link,.has-sub:focus-within .sub-link,.has-sub.open .sub-link,.has-sub:hover .sub-toggle,.has-sub.open .sub-toggle', 'color:var(--gold-soft)'],
      /* 目前所在頁面（active） */
      ['.menu a.current,.menu .sub-link.current,.menu .sub a.current,.menu .sub-toggle.current', 'color:var(--gold-soft)'],
      /* 禮儀服務：文字連結 + ∨ 箭頭 */
      ['.sub-head', 'display:inline-flex;align-items:center;gap:4px'],
      ['.menu .sub-toggle', 'padding:0 6px;min-width:36px;justify-content:center'],
      ['.nav-arrow', 'display:inline-block;font-size:.85em;line-height:1;text-decoration:none;transition:transform .3s'],
      ['.has-sub:hover .nav-arrow,.has-sub.open .nav-arrow', 'transform:rotate(180deg)'],
      ['.sub', 'list-style:none;margin:0;position:absolute;top:100%;left:50%;transform:translate(-50%,8px);min-width:240px;background:var(--navy);border:1px solid rgba(181,152,101,.4);border-radius:12px;padding:10px 0;opacity:0;visibility:hidden;transition:.3s;box-shadow:0 16px 36px rgba(0,0,0,.28)'],
      ['.sub::before', 'content:"";position:absolute;top:-14px;left:0;right:0;height:14px'],
      ['.menu .sub a', 'display:flex;align-items:center;padding:12px 24px;min-height:48px;font-size:.93rem;white-space:nowrap'],
      ['.menu .sub a:hover', 'background:rgba(181,152,101,.14);color:var(--gold-soft)'],
      ['.has-sub:hover .sub,.has-sub.open .sub,.has-sub:focus-within .sub', 'opacity:1;visibility:visible;transform:translate(-50%,0)'],
      /* LINE 按鈕 */
      ['.menu a.nav-cta', 'display:inline-flex;align-items:center;gap:8px;background:var(--green);color:#fff!important;border:1px solid var(--gold);padding:10px 22px;min-height:48px;border-radius:999px;font-size:.9rem;letter-spacing:.05em;line-height:1.4'],
      ['.menu a.nav-cta svg', 'width:22px;height:19px;flex:none'],
      ['.menu a.nav-cta:hover', 'background:var(--green-deep);border-color:#c9ad7c;box-shadow:0 0 0 3px rgba(181,152,101,.2),0 6px 18px rgba(45,106,79,.5)'],
      /* 字級切換（標準｜大｜特大） */
      ['.fs-item', 'display:flex;align-items:center'],
      ['.fs-ctl', 'display:inline-flex;align-items:stretch;border:1px solid rgba(181,152,101,.6);border-radius:999px;overflow:hidden;background:rgba(255,255,255,.04)'],
      ['.fs-label', 'display:inline-flex;align-items:center;padding:0 10px 0 14px;color:var(--gold-soft);font-size:.82rem;letter-spacing:.06em;white-space:nowrap'],
      ['.menu .fs-btn', 'min-height:48px;padding:0 13px;font-family:inherit;font-size:.9rem;letter-spacing:.04em;color:#e8e4da;background:transparent;border:0;border-left:1px solid rgba(181,152,101,.4);cursor:pointer;transition:.25s'],
      ['.menu .fs-btn:hover', 'background:rgba(181,152,101,.2)'],
      ['.menu .fs-btn[aria-pressed="true"]', 'background:var(--gold);color:#1a232d;font-weight:700'],
      /* 手機頂部快速字級鈕（桌機隱藏） */
      ['.fs-quick', 'display:none;align-items:center;gap:4px;margin-left:auto;margin-right:6px;min-height:48px;padding:0 14px;border:1px solid rgba(181,152,101,.6);border-radius:999px;background:transparent;color:#e8e4da;font-family:var(--sans);font-size:14px;line-height:1.2;white-space:nowrap;cursor:pointer'],
      ['.fs-quick b', 'color:var(--gold-soft);font-weight:700'],
      /* 漢堡鈕 */
      ['.burger', 'display:none;width:48px;height:48px;background:none;border:0;cursor:pointer;position:relative;flex:none'],
      ['.burger span', 'position:absolute;left:11px;right:11px;height:2px;background:#fff;transition:.3s'],
      ['.burger span:nth-child(1)', 'top:16px'],
      ['.burger span:nth-child(2)', 'top:23px'],
      ['.burger span:nth-child(3)', 'top:30px'],
      ['.burger.open span:nth-child(1)', 'top:23px;transform:rotate(45deg)'],
      ['.burger.open span:nth-child(2)', 'opacity:0'],
      ['.burger.open span:nth-child(3)', 'top:23px;transform:rotate(-45deg)']
    ].concat(cleanDropdownUnderlineRules()));

    /* 中等寬度：收緊間距；字級切換的「字級」文字標籤先隱藏 */
    css += '@media (max-width:1240px){' + scope(H, [
      ['.menu', 'gap:14px'],
      ['.menu a,.menu .sub-toggle', 'font-size:.9rem;letter-spacing:.05em'],
      ['.fs-label', 'display:none'],
      ['.brand', 'letter-spacing:.14em']
    ]) + '}';
    css += scope('html.ac-fs-1 ' + H, [['.fs-label', 'display:none']]);
    css += scope('html.ac-fs-2 ' + H, [['.fs-label', 'display:none']]);

    /* ---- Header：手機版（漢堡選單）。字級越大，越早切換成漢堡選單 ---- */
    css += '@media (max-width:960px){' + scope(H, mobileHeaderRules()) + '}';
    css += '@media (max-width:1180px){' + scope('html.ac-fs-1 ' + H, mobileHeaderRules()) + '}';
    css += '@media (max-width:1260px){' + scope('html.ac-fs-2 ' + H, mobileHeaderRules()) + '}';

    /* ---- Footer（排版與文字維持原樣，僅加大連結點擊範圍） ---- */
    css += scope(F, [
      ['footer', 'background:var(--navy-deep);color:#98a1ab;text-align:center;padding:34px 0;font-family:var(--sans);font-size:.88rem;letter-spacing:.04em'],
      ['.container', 'width:min(1160px,92%);margin:0 auto'],
      ['.fb', 'color:#e8e4da;font-family:"Noto Serif TC",serif;font-size:1.1rem;letter-spacing:.2em;margin-bottom:6px'],
      ['nav', 'margin:10px 0 12px;display:flex;flex-wrap:wrap;gap:6px 22px;justify-content:center'],
      ['nav a', 'color:inherit;text-decoration:none;transition:.3s;display:inline-flex;align-items:center;min-height:48px;padding:0 4px'],
      ['nav a:hover', 'color:var(--gold-soft)'],
      ['.legal', 'border-top:1px solid rgba(181,152,101,.35);margin-top:18px;padding-top:18px;margin-bottom:14px;color:#e8e4da;line-height:2'],
      ['.legal i', 'font-style:normal'],
      ['p', 'margin:0']
    ]);
    css += '@media (max-width:700px){' + scope(F, [
      ['.legal i', 'display:none'],
      ['.legal span', 'display:block']
    ]) + '}';

    /* ---- 手機版底部懸浮撥號列（按鈕高度 54px、間距 10px） ---- */
    css += scope(B, [['.float-bar', 'display:none']]);
    css += '@media (max-width:960px){' +
      'body.has-mobile-bar{padding-bottom:calc(96px + env(safe-area-inset-bottom))}' +
      scope(B, [
        ['.float-bar', 'display:grid;grid-template-columns:1fr 1fr 1fr;position:fixed;left:0;right:0;bottom:0;z-index:99;background:var(--navy-deep);border-top:1px solid rgba(181,152,101,.5);padding:10px 10px calc(10px + env(safe-area-inset-bottom));gap:10px;box-shadow:0 -6px 24px rgba(0,0,0,.2)'],
        ['.float-bar a', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:54px;padding:8px 4px;border-radius:12px;color:#fff;font-family:var(--sans);font-size:.82rem;letter-spacing:.04em;font-weight:500;text-decoration:none;line-height:1.3'],
        ['.float-bar .f1,.float-bar .f2', 'background:var(--gold)'],
        ['.float-bar .f3', 'background:var(--green);box-shadow:inset 0 0 0 1px var(--gold)'],
        ['.float-bar svg', 'width:22px;height:19px']
      ]) + '}';

    /* ---- 內文中的 LINE Logo ---- */
    css += '.ac-line-logo{width:22px;height:19px;flex:none;display:inline-block;vertical-align:middle}';

    /* ---- 右下角 ▲ TOP ---- */
    css += '#ac-top{position:fixed;right:28px;bottom:28px;z-index:98;width:54px;height:54px;border-radius:50%;' +
      'background:#24303C;color:#fff;border:1px solid #B59865;cursor:pointer;display:flex;flex-direction:column;' +
      'align-items:center;justify-content:center;gap:1px;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;' +
      'font-size:.62rem;line-height:1.05;letter-spacing:.04em;padding:0;box-shadow:0 6px 18px rgba(0,0,0,.25);' +
      'opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .35s ease,transform .35s ease,visibility .35s,background .3s,color .3s}' +
      '#ac-top.show{opacity:1;visibility:visible;transform:translateY(0)}' +
      '#ac-top:hover{background:#B59865;color:#24303C}' +
      '#ac-top span:first-child{font-size:.7rem}' +
      '@media (max-width:960px){#ac-top{right:16px;bottom:calc(108px + env(safe-area-inset-bottom))}}';

    /* ---- 提示視窗（列印防呆／分享提示共用） ---- */
    css += '#ac-modal{position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;background:rgba(26,35,45,.62);padding:20px}' +
      '#ac-modal.on{display:flex}' +
      '#ac-modal .ac-box{background:#F8F7F4;color:#1f2937;border:1px solid #B59865;border-radius:14px;max-width:440px;width:100%;padding:28px 26px 22px;' +
      'text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35);font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}' +
      '#ac-modal h3{font-size:1.1rem;letter-spacing:.12em;margin:0 0 12px;color:#24303C}' +
      '#ac-modal p{font-size:1rem;line-height:1.9;margin:0 0 20px;color:#1f2937}' +
      '#ac-modal textarea{display:block;width:100%;height:130px;margin:0 0 18px;padding:10px 12px;font:inherit;font-size:.9rem;line-height:1.6;color:#1f2937;background:#fff;border:1px solid #d9c9a6;border-radius:10px;resize:none}' +
      '#ac-modal textarea[hidden]{display:none}' +
      '#ac-modal button{background:#24303C;color:#fff;border:1px solid #B59865;border-radius:999px;padding:12px 36px;min-height:52px;font-size:1rem;letter-spacing:.08em;cursor:pointer;font-family:inherit}' +
      '#ac-modal button:hover{background:#B59865;color:#24303C}';

    /* ---- 列印時：不輸出共用元件，字級回復標準 ---- */
    css += '@media print{#ac-top,#ac-modal,.fs-quick{display:none!important}html{font-size:100%!important}}';

    return css;
  }

  /* ========== 5-1. 高齡無障礙全域樣式（高對比文字＋大尺寸點擊範圍） ========== */
  function buildA11yCSS() {
    var c = '';

    /* (1) 高對比深炭灰文字，輔助說明文字也加深（避免淺灰字難讀） */
    c += ':root{--text:#1f2937;--muted:#4b5563}';
    c += 'body{color:#1f2937}';
    c += '::placeholder{color:#6b7280;opacity:1}';

    /* (2) 按鈕、表單控制項、點擊目標：至少 48～54px，並留足間距避免誤觸 */
    c += '.btn{min-height:52px}';
    c += '.tab{min-height:48px}';
    c += '.jump a{display:inline-flex;align-items:center;min-height:48px}';
    c += '.faq summary{min-height:52px}';
    c += '.field input:not([type=checkbox]):not([type=radio]):not([type=hidden]),.field select{min-height:52px;font-size:1rem}';
    c += '.field textarea{min-height:120px;font-size:1rem}';
    c += '.check input{width:22px;height:22px}';
    c += '.check label{min-height:48px}';
    c += '.hero-actions,.cta-actions,.shop-actions,.book-actions,.store-actions,.loc-actions,.actions-row,.hero-cta-wrap,.card-act{gap:16px}';
    c += '.social{gap:16px}';

    /* 費用試算頁（#calc）專用控制項 */
    c += '#calc .btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px}';
    c += '#calc .opt span{display:flex;align-items:center;min-height:48px}';
    c += '#calc .opts{gap:12px}';
    c += '#calc .stepper button{width:48px;height:48px}';
    c += '#calc .linkbtn{display:inline-flex;align-items:center;min-height:48px}';
    c += '#calc select{min-height:48px}';
    c += '#calc input.in{min-height:48px}';

    /* 鍵盤操作焦點明顯 */
    c += 'a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:3px solid #B59865;outline-offset:2px}';

    return c;
  }

  /* ========== 6. 提示視窗與列印防呆 ========== */
  function isInAppBrowser() {
    var ua = navigator.userAgent || '';
    return /\bLine\//i.test(ua) || /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(ua) || /Instagram/i.test(ua);
  }

  function ensureModal() {
    var m = document.getElementById('ac-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'ac-modal';
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="ac-box"><h3></h3><p></p><textarea readonly hidden aria-label="可複製的內容"></textarea><button type="button">我知道了</button></div>';
      document.body.appendChild(m);
      m.addEventListener('click', function (e) {
        if (e.target === m || e.target.tagName === 'BUTTON') m.classList.remove('on');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') m.classList.remove('on');
      });
    }
    return m;
  }

  /* 通用提示：title 標題、msg 內文、manualText（選填，複製失敗時顯示可手動複製的文字框） */
  function showDialog(title, msg, manualText) {
    var m = ensureModal();
    m.querySelector('h3').textContent = title;
    m.querySelector('p').textContent = msg;
    var ta = m.querySelector('textarea');
    if (manualText) {
      ta.value = manualText;
      ta.hidden = false;
    } else {
      ta.value = '';
      ta.hidden = true;
    }
    m.classList.add('on');
    var btn = m.querySelector('button');
    if (btn && btn.focus) btn.focus();
    if (manualText) { try { ta.focus(); ta.select(); } catch (e) {} }
  }

  function showPrintTip() {
    showDialog('溫馨提醒', '請點選瀏覽器右上角（或右下角）選單，選擇『以預設瀏覽器（Safari / Chrome）開啟』即可連線印表機或儲存為 PDF');
  }

  window.safePrintPage = function () {
    if (isInAppBrowser()) { showPrintTip(); return; }
    window.print();
  };

  /* ========== 6-1. 分享到家族 LINE 群組：shareToLineGroup(customText) ========== */
  function copyText(text) {
    return new Promise(function (resolve) {
      function legacy() {
        try {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          try { ta.setSelectionRange(0, text.length); } catch (e) {}
          var ok = document.execCommand('copy');
          document.body.removeChild(ta);
          resolve(!!ok);
        } catch (err) { resolve(false); }
      }
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, legacy);
      } else {
        legacy();
      }
    });
  }

  function buildShareText(customText) {
    var title = (document.title || '安誠生命禮儀').trim();
    var url = location.href;
    var lines = ['各位家人好，想請大家一起看看、討論一下：', ''];
    if (typeof customText === 'string' && customText.trim()) {
      lines.push(customText.trim(), '', '參考頁面：' + title, url);
    } else {
      lines.push('「' + title + '」', url);
    }
    lines.push('', '有想法或疑問，歡迎直接在群組一起討論。');
    return lines.join('\n');
  }

  function shareFallback(text) {
    copyText(text).then(function (ok) {
      if (ok) {
        showDialog('已複製內容', '已複製內容，可直接貼到家族 LINE 群組討論。');
      } else {
        showDialog('請手動複製', '無法自動複製，請在下方框內全選並複製後，貼到家族 LINE 群組討論。', text);
      }
    });
  }

  window.shareToLineGroup = function (customText) {
    var text = buildShareText(customText);
    var lineUrl = 'https://line.me/R/share?text=' + encodeURIComponent(text);
    var ua = navigator.userAgent || '';
    var mobile = /Android|iPhone|iPad|iPod/i.test(ua) || /\bLine\//i.test(ua);

    if (mobile) {
      /* 手機：直接喚起 LINE 分享；若 2 秒多後頁面仍停留（未開啟 LINE），改為複製內容 */
      var left = false;
      var onVis = function () { if (document.hidden) left = true; };
      document.addEventListener('visibilitychange', onVis);
      window.location.href = lineUrl;
      setTimeout(function () {
        document.removeEventListener('visibilitychange', onVis);
        if (!left && !document.hidden) shareFallback(text);
      }, 2300);
      return;
    }

    /* 桌面：嘗試開啟電腦版 LINE 分享視窗，同時複製內容並提示，確保一定能轉貼 */
    var w = null;
    try {
      w = window.open(lineUrl, '_blank');
      if (w) { try { w.opener = null; } catch (e) {} }
    } catch (err) { w = null; }
    shareFallback(text);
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
    /* 視窗變寬、漢堡鈕消失（已是桌機版面）時，自動收合選單 */
    window.addEventListener('resize', function () {
      if (window.getComputedStyle(burger).display === 'none') closeAll();
    });

    /* 字級切換：選單內的「標準｜大｜特大」＋手機頂部快速鈕（循環切換） */
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-fs]') : null;
      if (t) { setScale(+t.getAttribute('data-fs'), true); return; }
      var q = e.target.closest ? e.target.closest('#fsQuick') : null;
      if (q) setScale((fsCurrent + 1) % FS_LEVELS.length, true);
    });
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

    /* 共用元件樣式 */
    var st = document.createElement('style');
    st.id = 'ac-common-css';
    st.textContent = buildCSS();
    document.head.appendChild(st);

    /* 高齡無障礙全域樣式（放在頁面樣式之後，確保高對比與大按鈕生效） */
    var a11y = document.createElement('style');
    a11y.id = 'ac-a11y-css';
    a11y.textContent = buildA11yCSS();
    document.head.appendChild(a11y);

    var h = mount('global-header', headerHTML(), 'top');
    mount('global-footer', footerHTML());
    mount('global-mobile-bar', mobileBarHTML());
    document.body.classList.add('has-mobile-bar');

    markActive(h);
    bindHeader(h);
    setScale(fsCurrent, false);      // 導覽列建立後，同步字級按鈕狀態
    unifyLineLogos();
    initTop();

    /* 跨分頁同步字級 */
    window.addEventListener('storage', function (e) {
      if (e.key === FS_KEY) setScale(fsRead(), false);
    });

    /* 可選：任何帶 data-print 的按鈕，自動套用列印防呆 */
    document.querySelectorAll('[data-print]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); window.safePrintPage(); });
    });

    /* 可選：任何帶 data-share-line 的按鈕，一鍵分享到家族 LINE 群組（data-share-text 為自訂摘要） */
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-share-line]') : null;
      if (!t) return;
      e.preventDefault();
      window.shareToLineGroup(t.getAttribute('data-share-text') || undefined);
    });
  }

  /* 腳本放在 </body> 前時，容器已存在，立即執行（確保後面頁面自己的 script 找得到 #burger 等元素） */
  if (document.getElementById('global-header') || document.readyState !== 'loading') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();
