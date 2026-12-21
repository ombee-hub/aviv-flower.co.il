/* ============================================================
   Aviv Flower — mobile hamburger + side drawer
   Desktop keeps the regular horizontal menu; below 900px a
   hamburger button opens a side drawer with the same links.
   Everything is built from the existing header, so the drawer
   always matches the real menu.
   ============================================================ */
(function () {
  'use strict';

  var navwrap = document.querySelector('header.site .nav');
  if (!navwrap) return;
  var links = navwrap.querySelector('.nav-links');
  if (!links || links.children.length < 2) return;

  /* ---------- dropdown sub-menus (chevron opens/closes) ---------- */
  var IS_ZH = (document.documentElement.lang || 'en').toLowerCase().indexOf('zh') === 0;
  /* menu icons: 24px line drawings, drawn in the current text colour */
  var ICONS = {
    flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C12 6 14 4 12 2c-2 2 0 4 0 7.5zM14.5 12c3.5 0 5.5 2 7.5 0-2-2-4 0-7.5 0zM12 14.5c0 3.5-2 5.5 0 7.5 2-2 0-4 0-7.5zM9.5 12C6 12 4 10 2 12c2 2 4 0 7.5 0z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    basket: '<path d="M3 10h18l-2 10H5L3 10z"/><path d="M8 10l4-6 4 6M9 14v3M15 14v3"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15z"/><path d="M5 19l8-8"/>',
    blossom: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    citrus: '<circle cx="12" cy="13" r="8"/><path d="M12 5v16M5 10l14 6M5 16l14-6"/><path d="M12 5c0-1.5 1-3 3-3"/>',
    carrot: '<path d="M15 9L4 20l9-3 4-5"/><path d="M15 9c.5-2.5 2-4.5 5-5M15 9c2.5-.5 4.5-2 5-5M8 15l2 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    sprout: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2.5-5-6-5 0 3 2.5 5 6 5z"/>',
    truck: '<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    building: '<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-5h6v5M8 8h2M14 8h2M8 12h2M14 12h2"/>',
    news: '<path d="M4 5h13v15H6a2 2 0 0 1-2-2V5z"/><path d="M17 9h3v9a2 2 0 0 1-2 2"/><path d="M7 9h7M7 13h7M7 17h4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    vase: '<path d="M9 3h6M10 3v3c-3 2-4 5-4 8 0 4 2 7 6 7s6-3 6-7c0-3-1-6-4-8V3"/>'
  };
  var SUBMENUS = IS_ZH ? [
    { href: 'flowers.html', head: '我们的鲜花', items: [
      ['flowers.html', '鲜花目录', 'HARMONIE 全系列', 'flower'],
      ['flowers-selection.html', '品种一览', '按科属 A–Z 浏览', 'grid']
    ] },
    { href: 'produce.html', head: '来自田间', items: [
      ['produce.html', '全部农产品', '所有产品线', 'basket'],
      ['herbs.html', '新鲜香草', '每日采收的烹饪香草', 'leaf'],
      ['edible-flowers.html', '食用花卉', '用于摆盘与甜点的花瓣', 'blossom'],
      ['exotic-fruits.html', '稀有水果', '迷你柑橘、无花果等', 'citrus'],
      ['vegetables.html', '特色蔬菜', '特色蔬菜项目', 'carrot']
    ] },
    { href: 'about.html', head: '认识 Aviv', items: [
      ['about.html', '关于我们', '始于 1988 年', 'info'],
      ['growers.html', '精英种植户', '遍布以色列的合作农场', 'sprout'],
      ['operations.html', '运营流程', '从田间到拍卖钟', 'truck'],
      ['vision.html', '愿景与目标', '我们的方向', 'target'],
      ['germany.html', 'Aviv 德国公司', 'Aviv Agrarprodukte GmbH', 'building']
    ] },
    { href: 'news.html', head: '最新动态', items: [
      ['news.html', '全部新闻', 'Aviv 最新消息', 'news'],
      ['news-events.html', '展会活动', '展会与开放日', 'calendar'],
      ['news-press.html', '媒体报道', '媒体中的 Aviv', 'mic'],
      ['news-newsletters.html', '订阅通讯', '每季邮件通讯', 'mail'],
      ['news-vase.html', '花瓶之外', '花卉世界的故事', 'vase']
    ] }
  ] : [
    { href: 'flowers.html', head: 'Our flowers', items: [
      ['flowers.html', 'Flower catalogue', 'The full HARMONIE range', 'flower'],
      ['flowers-selection.html', 'Flower selection', 'Browse by family A–Z', 'grid']
    ] },
    { href: 'produce.html', head: 'Fresh from the field', items: [
      ['produce.html', 'All fresh produce', 'Every produce line', 'basket'],
      ['herbs.html', 'Herbs', 'Culinary herbs, cut daily', 'leaf'],
      ['edible-flowers.html', 'Edible flowers', 'Petals for plating & patisserie', 'blossom'],
      ['exotic-fruits.html', 'Exotic fruits', 'Mini-citrus, figs and more', 'citrus'],
      ['vegetables.html', 'Vegetables', 'Specialty vegetable programs', 'carrot']
    ] },
    { href: 'about.html', head: 'Get to know Aviv', items: [
      ['about.html', 'About us', 'Our story since 1988', 'info'],
      ['growers.html', 'Our growers', 'Partner farms across Israel', 'sprout'],
      ['operations.html', 'Our operations', 'From field to auction clock', 'truck'],
      ['vision.html', 'Vision & goals', 'Where we\'re heading', 'target'],
      ['germany.html', 'Aviv Germany', 'Aviv Agrarprodukte GmbH', 'building']
    ] },
    { href: 'news.html', head: 'What\'s new', items: [
      ['news.html', 'All news', 'Updates from Aviv', 'news'],
      ['news-events.html', 'Events', 'Trade shows & open days', 'calendar'],
      ['news-press.html', 'From the press', 'Aviv in the media', 'mic'],
      ['news-newsletters.html', 'Newsletters', 'Season notes by email', 'mail'],
      ['news-vase.html', 'Out of the Vase', 'Stories from the flower world', 'vase']
    ] }
  ];

  function closeAllSubs() {
    Array.prototype.forEach.call(links.querySelectorAll('.nav-item.open'), function (i) {
      i.classList.remove('open');
      i.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false');
    });
  }

  SUBMENUS.forEach(function (cfg) {
    var a = links.querySelector('a[href="' + cfg.href + '"]');
    if (!a) return;

    var item = document.createElement('div');
    item.className = 'nav-item';
    a.parentNode.insertBefore(item, a);
    item.appendChild(a);

    var t = document.createElement('button');
    t.className = 'sub-toggle';
    t.type = 'button';
    t.setAttribute('aria-expanded', 'false');
    t.setAttribute('aria-label', IS_ZH ? '展开子菜单' : 'Toggle submenu');
    t.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    item.appendChild(t);

    var m = document.createElement('div');
    m.className = 'sub-menu';
    /* desktop: a label, then items with icon, title and a short line (the drawer shows titles only) */
    var head = document.createElement('div');
    head.className = 'sub-head';
    head.textContent = cfg.head;
    m.appendChild(head);
    cfg.items.forEach(function (it) {
      var s = document.createElement('a');
      s.href = it[0];
      s.className = 'sub-item';
      s.innerHTML = '<span class="sub-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        ICONS[it[3]] + '</svg></span><strong></strong><small></small>';
      s.querySelector('strong').textContent = it[1];
      s.querySelector('small').textContent = it[2];
      m.appendChild(s);
    });
    item.appendChild(m);

    var closeTimer;
    function open(o) {
      if (o) closeAllSubs();
      item.classList.toggle('open', o);
      t.setAttribute('aria-expanded', String(o));
    }
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      open(!item.classList.contains('open'));
    });
    item.addEventListener('mouseenter', function () { clearTimeout(closeTimer); open(true); });
    item.addEventListener('mouseleave', function () { closeTimer = setTimeout(function () { open(false); }, 220); });
  });

  document.addEventListener('click', function (e) {
    if (!links.contains(e.target)) closeAllSubs();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllSubs();
  });

  /* ---------- hamburger button ---------- */
  var mbtn = document.createElement('button');
  mbtn.className = 'menu-btn';
  mbtn.type = 'button';
  mbtn.setAttribute('aria-label', 'Open menu');
  mbtn.setAttribute('aria-expanded', 'false');
  mbtn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  navwrap.appendChild(mbtn);

  /* ---------- overlay + drawer ---------- */
  var overlay = document.createElement('div');
  overlay.className = 'drawer-overlay';

  var drawer = document.createElement('aside');
  drawer.className = 'drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-label', 'Menu');

  var head = document.createElement('div');
  head.className = 'drawer-head';
  var headerLogo = navwrap.querySelector('.logo img');
  var headerHome = navwrap.querySelector('a.logo');
  /* logo links back to the home page, like the header logo */
  head.innerHTML =
    '<a class="drawer-logo" href="' + (headerHome ? headerHome.getAttribute('href') : 'index.html') + '"' +
    ' aria-label="' + (headerHome ? headerHome.getAttribute('aria-label') : 'Aviv Flower — home') + '">' +
    '<img src="' + (headerLogo ? headerLogo.getAttribute('src') : 'images/aviv-logo.webp') + '" alt="Aviv — Harmonie flowers"></a>' +
    '<button class="drawer-close" type="button" aria-label="Close menu">&#10005;</button>';
  drawer.appendChild(head);

  var nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Mobile');
  nav.innerHTML = links.innerHTML;
  drawer.appendChild(nav);

  /* drawer sub-menus fold open and shut with their arrow; the current page's group starts open */
  Array.prototype.forEach.call(nav.querySelectorAll('.nav-item'), function (item) {
    var t = item.querySelector('.sub-toggle');
    if (!t) return;
    item.classList.remove('open');
    var current = !!item.querySelector('[aria-current="page"]');
    item.classList.toggle('open', current);
    t.setAttribute('aria-expanded', String(current));
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var o = !item.classList.contains('open');
      item.classList.toggle('open', o);
      t.setAttribute('aria-expanded', String(o));
    });
  });

  /* language choice, same options (and flags) as the header switcher */
  var headerLang = navwrap.querySelector('.lang-menu');
  if (headerLang) {
    var langWrap = document.createElement('div');
    langWrap.className = 'drawer-lang';
    var pageLang = (document.documentElement.lang || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
    Array.prototype.forEach.call(headerLang.querySelectorAll('a'), function (src) {
      var a = src.cloneNode(true);
      var code = (a.getAttribute('lang') || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
      if (code === pageLang) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
      a.addEventListener('click', function (e) {
        try { localStorage.setItem('aviv-lang', code); } catch (err) {}
        if (a.getAttribute('href') === '#') e.preventDefault(); /* current language stays */
      });
      langWrap.appendChild(a);
    });
    drawer.appendChild(langWrap);
  }

  /* WebShop button, same as in the header */
  var shop = navwrap.querySelector('.webshop-btn');
  if (shop) {
    var shopWrap = document.createElement('div');
    shopWrap.className = 'drawer-shop';
    shopWrap.appendChild(shop.cloneNode(true));
    drawer.appendChild(shopWrap);
  }

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  /* ---------- behaviour ---------- */
  function setOpen(open) {
    document.documentElement.classList.toggle('drawer-open', open);
    mbtn.setAttribute('aria-expanded', String(open));
    if (open) drawer.querySelector('.drawer-close').focus();
    else mbtn.focus();
  }

  mbtn.addEventListener('click', function () {
    setOpen(!document.documentElement.classList.contains('drawer-open'));
  });
  overlay.addEventListener('click', function () { setOpen(false); });
  drawer.querySelector('.drawer-close').addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.documentElement.classList.contains('drawer-open')) setOpen(false);
  });

  /* close when a link inside is clicked (same-page anchors etc.) */
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) document.documentElement.classList.remove('drawer-open');
  });

  /* close automatically when the viewport grows into desktop layout */
  var desktop = window.matchMedia('(min-width: 901px)');
  function onDesktop(e) {
    if (e.matches && document.documentElement.classList.contains('drawer-open')) {
      document.documentElement.classList.remove('drawer-open');
      mbtn.setAttribute('aria-expanded', 'false');
    }
  }
  if (desktop.addEventListener) desktop.addEventListener('change', onDesktop);
  else if (desktop.addListener) desktop.addListener(onDesktop); /* older browsers */
})();

/* ---------- stats: numbers count up from 0 when the row scrolls into view ---------- */
(function () {
  'use strict';

  var stats = document.querySelectorAll('.stat b');
  if (!stats.length || !('IntersectionObserver' in window)) return;
  /* "Pause Animations" in the accessibility panel: leave the numbers as they are */
  if (document.documentElement.classList.contains('a11y-noanim-1')) return;

  var items = [];
  Array.prototype.forEach.call(stats, function (b) {
    var node = b.firstChild;
    if (!node || node.nodeType !== 3) return;
    var target = parseInt(node.nodeValue, 10);
    var suffix = b.querySelector('i');
    /* ranges such as "2–5°C" stay as written */
    if (isNaN(target) || (suffix && /^[–-]/.test(suffix.textContent))) return;
    node.nodeValue = '0';
    items.push({ el: b, node: node, target: target });
  });

  function run(item) {
    var start = null, DURATION = 1600;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / DURATION, 1);
      var eased = 1 - Math.pow(1 - p, 3); /* ease-out */
      item.node.nodeValue = String(Math.round(item.target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      items.forEach(function (it) { if (it.el === e.target) run(it); });
    });
  }, { threshold: 0.4 });
  items.forEach(function (it) { io.observe(it.el); });
})();
