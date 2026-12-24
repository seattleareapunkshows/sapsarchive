(function () {
  if (window.SAPSApp || window.__sapsWeb) return;
  window.__sapsWeb = true;

  var root = document.documentElement;
  root.classList.add('saps-web');
  if (!document.querySelector('meta[name="viewport"]')) {
    var vp = document.createElement('meta');
    vp.name = 'viewport';
    vp.content = 'width=device-width, initial-scale=1';
    document.head.appendChild(vp);
  }

  var SITE = 'https://www.seattleareapunkshows.org/';
  var EMAIL = 'seattleareapunkshows@gmail.com';
  var DONATE = 'https://www.paypal.me/electricblizzard';
  var APK = 'https://github.com/seattleareapunkshows/sapsarchive/releases/latest';
  var FOLLOW = [
    ['Instagram', 'https://www.instagram.com/seattleareapunkshowsss'],
    ['Bluesky', 'https://bsky.app/profile/sapspresents.bsky.social'],
    ['Tumblr', 'https://www.tumblr.com/seattleareapunkshows']
  ];
  var THEMES = {
    green: { label: 'Green', accent: '#92dd3b', bg: 'themes/green.jpg' },
    leopard: { label: 'Pink', accent: '#ff2e63', bg: 'leopard.jpg' },
    blue: { label: 'Blue', accent: '#3bcfe0', bg: 'themes/blue.jpg' },
    red: { label: 'Red', accent: '#e04d3c', bg: 'themes/red.jpg' },
    yellow: { label: 'Yellow', accent: '#e0ce3c', bg: 'themes/yellow.jpg' },
    black: { label: 'Black', accent: '#ffffff', bg: null }
  };
  var FONTS = { crass: 'Crass', typewriter: 'Typewriter', discharge: 'Discharge' };

  var ICON = {
    menu: 'M3,18h18v-2H3v2zm0,-5h18v-2H3v2zm0,-7v2h18V6H3z',
    save: 'M17,3H7c-1.1,0 -1.99,0.9 -1.99,2L5,21l7,-3 7,3V5c0,-1.1 -0.9,-2 -2,-2zM17,18l-5,-2.18L7,18V5h10v13z',
    saved: 'M17,3H7c-1.1,0 -1.99,0.9 -1.99,2L5,21l7,-3 7,3V5c0,-1.1 -0.9,-2 -2,-2z',
    download: 'M19,9h-4V3H9v6H5l7,7 7,-7zM5,18v2h14v-2H5z',
    share: 'M18,16.08c-0.76,0 -1.44,0.3 -1.96,0.77L8.91,12.7c0.05,-0.23 0.09,-0.46 0.09,-0.7s-0.04,-0.47 -0.09,-0.7l7.05,-4.11c0.54,0.5 1.25,0.81 2.04,0.81 1.66,0 3,-1.34 3,-3s-1.34,-3 -3,-3 -3,1.34 -3,3c0,0.24 0.04,0.47 0.09,0.7L8.04,9.81C7.5,9.31 6.79,9 6,9c-1.66,0 -3,1.34 -3,3s1.34,3 3,3c0.79,0 1.5,-0.31 2.04,-0.81l7.12,4.16c-0.05,0.21 -0.08,0.43 -0.08,0.65 0,1.61 1.31,2.92 2.92,2.92 1.61,0 2.92,-1.31 2.92,-2.92s-1.31,-2.92 -2.92,-2.92z',
    map: 'M12,2C8.13,2 5,5.13 5,9c0,5.25 7,13 7,13s7,-7.75 7,-13c0,-3.87 -3.13,-7 -7,-7zM12,11.5c-1.38,0 -2.5,-1.12 -2.5,-2.5s1.12,-2.5 2.5,-2.5 2.5,1.12 2.5,2.5 -1.12,2.5 -2.5,2.5z',
    home: 'M10,20v-6h4v6h5v-8h3L12,3 2,12h3v8z',
    event: 'M17,12h-5v5h5v-5zM16,1v2H8V1H6v2H5c-1.11,0 -1.99,0.9 -1.99,2L3,19c0,1.1 0.89,2 2,2h14c1.1,0 2,-0.9 2,-2V5c0,-1.1 -0.9,-2 -2,-2h-1V1h-2zM19,19H5V8h14v11z',
    place: 'M12,2C8.13,2 5,5.13 5,9c0,5.25 7,13 7,13s7,-7.75 7,-13c0,-3.87 -3.13,-7 -7,-7z',
    star: 'M12,17.27L18.18,21l-1.64,-7.03L22,9.24l-7.19,-0.61L12,2 9.19,8.63 2,9.24l5.46,4.73L5.82,21z',
    ticket: 'M22,10V6c0,-1.11 -0.9,-2 -2,-2H4c-1.1,0 -1.99,0.89 -1.99,2v4c1.1,0 1.99,0.9 1.99,2s-0.89,2 -2,2v4c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2v-4c-1.1,0 -2,-0.9 -2,-2s0.9,-2 2,-2z',
    mail: 'M20,4H4c-1.1,0 -1.99,0.9 -1.99,2L2,18c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V6c0,-1.1 -0.9,-2 -2,-2zM20,8l-8,5 -8,-5V6l8,5 8,-5v2z',
    settings: 'M19.14,12.94c0.04,-0.3 0.06,-0.61 0.06,-0.94 0,-0.32 -0.02,-0.64 -0.07,-0.94l2.03,-1.58c0.18,-0.14 0.23,-0.41 0.12,-0.61l-1.92,-3.32c-0.12,-0.22 -0.37,-0.29 -0.59,-0.22l-2.39,0.96c-0.5,-0.38 -1.03,-0.7 -1.62,-0.94L14.4,2.81c-0.04,-0.24 -0.24,-0.41 -0.48,-0.41h-3.84c-0.24,0 -0.43,0.17 -0.47,0.41L9.25,5.35C8.66,5.59 8.12,5.92 7.63,6.29L5.24,5.33c-0.22,-0.08 -0.47,0 -0.59,0.22L2.74,8.87C2.62,9.08 2.66,9.34 2.86,9.48l2.03,1.58C4.84,11.36 4.8,11.69 4.8,12s0.02,0.64 0.07,0.94l-2.03,1.58c-0.18,0.14 -0.23,0.41 -0.12,0.61l1.92,3.32c0.12,0.22 0.37,0.29 0.59,0.22l2.39,-0.96c0.5,0.38 1.03,0.7 1.62,0.94l0.36,2.54c0.05,0.24 0.24,0.41 0.48,0.41h3.84c0.24,0 0.44,-0.17 0.47,-0.41l0.36,-2.54c0.59,-0.24 1.13,-0.56 1.62,-0.94l2.39,0.96c0.22,0.08 0.47,0 0.59,-0.22l1.92,-3.32c0.12,-0.22 0.07,-0.47 -0.12,-0.61L19.14,12.94zM12,15.6c-1.98,0 -3.6,-1.62 -3.6,-3.6s1.62,-3.6 3.6,-3.6 3.6,1.62 3.6,3.6S13.98,15.6 12,15.6z',
    link: 'M3.9,12c0,-1.71 1.39,-3.1 3.1,-3.1h4V7H7c-2.76,0 -5,2.24 -5,5s2.24,5 5,5h4v-1.9H7c-1.71,0 -3.1,-1.39 -3.1,-3.1zM8,13h8v-2H8v2zm9,-6h-4v1.9h4c1.71,0 3.1,1.39 3.1,3.1s-1.39,3.1 -3.1,3.1h-4V17h4c2.76,0 5,-2.24 5,-5s-2.24,-5 -5,-5z',
    news: 'M4,4h16c1.1,0 2,0.9 2,2v12c0,1.1 -0.9,2 -2,2H4c-1.1,0 -2,-0.9 -2,-2V6c0,-1.1 0.9,-2 2,-2zM5,7v3h14V7H5zM5,12v5h6v-5H5zM13,12v2h6v-2h-6zM13,15.5v1.5h6v-1.5h-6z',
    beer: 'M7,2h10l-1,4H8zM6,7h12v11c0,2.21 -1.79,4 -4,4h-4c-2.21,0 -4,-1.79 -4,-4z'
  };
  function svg(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>'; }

  function get(k, d) { try { var v = localStorage.getItem('saps.' + k); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem('saps.' + k, v); } catch (e) {} }
  var bookmarks = {};
  try { (JSON.parse(get('bookmarks', '[]')) || []).forEach(function (f) { bookmarks[f] = true; }); } catch (e) {}
  function saveBookmarks() { set('bookmarks', JSON.stringify(Object.keys(bookmarks))); }
  function todayKey() {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  }
  function isPast(file) {
    var m = /^(\d{2})\.(\d{2})\.(\d{2})/.exec(String(file || ''));
    return !!m && ('20' + m[3] + '-' + m[1] + '-' + m[2]) < todayKey();
  }
  (function () {
    var site = window.SAPS_POSTED, known = site && Object.keys(site).length;
    var gone = Object.keys(bookmarks).filter(function (f) { return isPast(f) || (known && !site[f]); });
    gone.forEach(function (f) { delete bookmarks[f]; });
    if (gone.length) saveBookmarks();
  })();

  function theme() { var t = get('theme', 'green'); return THEMES[t] ? t : 'green'; }
  function font() { var f = get('font', 'crass'); return FONTS[f] ? f : 'crass'; }
  function allAgesOnly() { return get('allAges', '0') === '1'; }
  function wallIcons() { return get('wallIcons', '1') !== '0'; }
  function wallDates() { return get('wallDates', '1') !== '0'; }

  var themeStyle = document.createElement('style');
  document.head.appendChild(themeStyle);
  function applyLook() {
    var t = theme(), th = THEMES[t];
    root.style.setProperty('--saps-accent', th.accent);
    root.style.setProperty('--saps-link', t === 'black' ? '#ffffff' : t === 'yellow' ? '#92dd3b' : '#e0ce3c');
    root.setAttribute('data-font', font());
    root.setAttribute('data-theme', t);
    root.classList.toggle('saps-noicons', !wallIcons());
    root.classList.toggle('saps-nodates', !wallDates());
    themeStyle.textContent = 'html.saps-web body{background-image:' + (th.bg ? 'url("' + th.bg + '")' : 'none') + '!important}';
  }
  applyLook();

  var VENUES = (window.SAPS_VENUES && window.SAPS_VENUES.cities) || [];
  var byKey = {}, cityOrder = {}, townVenue = {};
  function key(n) {
    n = String(n || '').toLowerCase().trim();
    if (n.indexOf('the ') === 0) n = n.slice(4);
    return n.replace(/[^a-z0-9]/g, '');
  }
  VENUES.forEach(function (c, ci) {
    cityOrder[c.city] = ci;
    c.venues.forEach(function (v) {
      v.city = c.city;
      byKey[key(v.name)] = v;
      if (v.inCity) townVenue[key(c.city)] = v;
      (v.aliases || []).forEach(function (a) { byKey[key(a)] = v; });
    });
  });
  function describe(file) {
    var n = String(file || '').replace(/;/g, ' ').replace(/\s+/g, ' ').trim();
    while (/\.(jpe?g|png|gif|webp)$/i.test(n)) n = n.replace(/\.(jpe?g|png|gif|webp)$/i, '').trim();
    n = n.replace(/^\d{1,2}[.\-]\d{1,2}[.\-]\d{2,4}/, '');
    return n.trim().replace(/\s*\(\d+\)$/, '').trim();
  }
  function venueOf(file) {
    var n = describe(file), m = /^(?:at|@)\s+(.+)$/i.exec(n);
    if (m) return byKey[key(m[1])] || null;
    var t = /\s+at\s+([^,]+)$/i.exec(n);
    if (t && byKey[key(t[1])]) return byKey[key(t[1])];
    var town = /(?:^|\s+)in\s+([^,]+?)(?:,?\s+WA)?$/i.exec(n);
    if (town && townVenue[key(town[1])]) return townVenue[key(town[1])];
    var fv = window.SAPS_FOLDER_VENUE;
    if (fv) return fv[file] ? byKey[key(fv[file])] || null : null;
    if (/^in\s+.+$/i.test(n)) return null;
    if (n.length > 10) return byKey[key('Lucky Liquor')] || null;
    return null;
  }
  function isSecret(v) { return !v.address || /^ask a punk$/i.test(v.address.trim()); }
  function displayAddress(v) {
    if (!v.address) return '';
    if (isSecret(v)) return v.address;
    var i = v.address.indexOf(' (');
    return i < 0 ? v.address + ', ' + v.city : v.address.slice(0, i) + ', ' + v.city + v.address.slice(i);
  }
  function mapQuery(v) {
    if (isSecret(v)) return null;
    var a = v.address.replace(/\s*\([^)]*\)/g, ''), d = a.search(/\d/);
    if (d > 0) a = a.slice(d);
    return a.replace(/[,\s]+$/, '').trim() + ', ' + v.city + ', WA';
  }
  function mapsUrl(q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }
  function allAgesOk(file) { var v = venueOf(file); return !!(v && v.allAges !== 'no'); }

  function fileOfSrc(src) {
    src = String(src || '').split('?')[0].split('#')[0];
    var seg = src.slice(src.lastIndexOf('/') + 1);
    try { return decodeURIComponent(seg); } catch (e) { return seg; }
  }
  function imgOf(flyer) { return flyer.querySelector('img'); }
  function srcOf(img) { return img.getAttribute('src') || img.src; }
  function absolute(src) { try { return new URL(src, location.protocol === 'file:' ? SITE : location.href).href; } catch (e) { return src; } }
  function stop(e) { e.preventDefault(); e.stopPropagation(); }

  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9900;margin:0;padding:12px 20px;' +
        'background:#000;color:#fff;border:2px solid var(--saps-accent);border-radius:10px;font-size:16px;display:none;max-width:90vw;text-align:center';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.style.display = 'block';
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.style.display = 'none'; }, 2200);
  }

  function button(cls, path, label, onTap) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'saps-btn ' + cls;
    b.title = label;
    b.setAttribute('aria-label', label);
    b.innerHTML = svg(path);
    b.addEventListener('click', function (e) { stop(e); onTap(b); });
    return b;
  }
  function paintSave(b, on) {
    b.classList.toggle('on', on);
    b.innerHTML = svg(on ? ICON.saved : ICON.save);
    b.title = on ? 'Bookmarked' : 'Bookmark';
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  function shareFlyer(src, caption) {
    var url = absolute(src), title = 'Seattle Area Punk Shows' + (caption ? ' \u2013 ' + caption : '');
    if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
    var done = function () { toast('Link copied'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, function () { prompt('Copy this link:', url); });
    else prompt('Copy this link:', url);
  }
  function makeBar(src, caption, withMap) {
    var file = fileOfSrc(src), bar = document.createElement('div');
    bar.className = 'saps-actions';
    var save = button('saps-save', ICON.save, 'Bookmark', function (b) {
      if (bookmarks[file]) delete bookmarks[file]; else bookmarks[file] = true;
      saveBookmarks();
      repaintSaves();
      updateMenuCount();
      toast(bookmarks[file] ? 'Bookmarked' : 'Bookmark removed');
      if (view === 'bookmarks') refreshBase();
    });
    save.setAttribute('data-file', file);
    paintSave(save, !!bookmarks[file]);
    bar.appendChild(save);
    var tix = (window.SAPS_TICKETS || {})[file];
    if (tix) {
      var t = document.createElement('a');
      t.className = 'saps-btn saps-ticket';
      t.href = tix; t.target = '_blank'; t.rel = 'noopener';
      t.setAttribute('aria-label', 'Tickets');
      t.innerHTML = svg(ICON.ticket) + '<span>TICKETS</span>';
      t.addEventListener('click', function (e) { e.stopPropagation(); });
      bar.appendChild(t);
    }
    var v = withMap ? venueOf(file) : null, q = v && mapQuery(v);
    if (q) bar.appendChild(button('saps-mapbtn', ICON.map, 'Open ' + v.name + ' in Maps', function () { window.open(mapsUrl(q), '_blank', 'noopener'); }));
    return bar;
  }
  function repaintSaves() {
    var bs = document.querySelectorAll('.saps-save');
    for (var i = 0; i < bs.length; i++) paintSave(bs[i], !!bookmarks[bs[i].getAttribute('data-file')]);
  }
  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function dateText(file) {
    var m = /^(\d{2})\.(\d{2})\.(\d{2})/.exec(String(file || ''));
    if (!m || +m[1] < 1 || +m[1] > 12) return '';
    var d = new Date(2000 + +m[3], +m[1] - 1, +m[2]), day = d.getDate();
    var suf = (day % 100 >= 11 && day % 100 <= 13) ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] || 'th');
    return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()] + ', ' + MONTH_NAMES[d.getMonth()] + ' ' + day + suf;
  }
  function venueBox(file) {
    var v = venueOf(file);
    if (!v || !v.address) return null;
    var box = document.createElement('div');
    box.className = 'saps-venue';
    var name = document.createElement('div');
    name.className = 'saps-venue-name';
    name.textContent = v.name;
    box.appendChild(name);
    box.appendChild(addressLink(v));
    return box;
  }
  function addressLink(v) {
    var q = mapQuery(v), a = document.createElement(q ? 'a' : 'span');
    a.className = 'saps-addr' + (q ? '' : ' saps-secret');
    a.textContent = displayAddress(v);
    if (q) { a.href = mapsUrl(q); a.target = '_blank'; a.rel = 'noopener'; a.addEventListener('click', function (e) { e.stopPropagation(); }); }
    return a;
  }

  var refreshBaseRef = null;
  var page = document.getElementById('flyerWall') ? 'index' : document.getElementById('monthSelect') ? 'calendar' : document.getElementById('sapsPresents') ? 'presents' : document.getElementById('sapsNews') ? 'news' : document.getElementById('sapsSubmit') ? 'submit' : 'presales';
  var view = 'all';
  var titles = { all: 'Seattle Area Punk Shows', bookmarks: 'Bookmarked Events', venues: 'Venues', settings: 'Settings' };

  var bar = document.createElement('div');
  bar.className = 'saps-bar';
  bar.innerHTML = '<button type="button" class="saps-burger" aria-label="Menu">' + svg(ICON.menu) + '</button>' +
    '<a class="saps-title" href="index.html">Seattle Area Punk Shows</a>';
  var shade = document.createElement('div');
  shade.className = 'saps-shade';
  var drawer = document.createElement('nav');
  drawer.className = 'saps-drawer';
  drawer.setAttribute('aria-label', 'Menu');
  var onIndex = page === 'index';
  function item(href, icon, text, id) {
    return '<a class="saps-item" href="' + href + '"' + (id ? ' data-view="' + id + '"' : '') + '>' + svg(icon) + '<span>' + text + '</span>' +
      (id === 'bookmarks' ? '<span class="saps-count"></span>' : '') + '</a>';
  }
  var ix = onIndex ? '' : 'index.html';
  drawer.innerHTML = '<div class="saps-dtitle">Seattle<br>Area<br>Punk<br>Shows</div><div class="saps-dbar"></div>' +
    item(ix + '#bookmarks', ICON.saved, 'Bookmarked Events', 'bookmarks') +
    '<div class="saps-sep"></div>' +
    (!window.SAPS_PRESENTS ? '' : item('presents.html', ICON.star, 'SAPS Presents', 'presents')) +
    (window.SAPS_PRESALES === 0 ? '' : item('presales.html', ICON.ticket, 'Pre-Sales', 'presales')) +
    (!window.SAPS_NEWS ? '' : item('news.html', ICON.news, 'News', 'news')) +
    item(ix + '#venues', ICON.place, 'Venues', 'venues') +
    item(ix + '#', ICON.home, 'All Shows', 'all') +
    item('calendar.html', ICON.event, 'Calendar View', 'calendar') +
    item(window.SAPS_SUBMIT ? 'submit.html' : 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Flyer submission'), ICON.mail, 'Submit a Flyer', window.SAPS_SUBMIT ? 'submit' : '') +
    '<div class="saps-sep"></div>' +
    item(ix + '#settings', ICON.settings, 'Settings', 'settings') +
    '<div class="saps-logo"><img src="web/logo.png" alt=""></div>';
  document.body.insertBefore(drawer, document.body.firstChild);
  document.body.insertBefore(shade, document.body.firstChild);
  document.body.insertBefore(bar, document.body.firstChild);
  function openMenu(on) { drawer.classList.toggle('open', on); shade.classList.toggle('open', on); }
  bar.querySelector('.saps-burger').addEventListener('click', function () { openMenu(!drawer.classList.contains('open')); });
  shade.addEventListener('click', function () { openMenu(false); });
  drawer.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    openMenu(false);
    if (a.getAttribute('data-view') === 'submit' && window.SAPS_openSubmit && window.SAPS_openSubmit()) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openMenu(false); });
  function updateMenuCount() {
    var n = Object.keys(bookmarks).filter(function (f) { return !isPast(f) && (!allAgesOnly() || allAgesOk(f)); }).length;
    var c = drawer.querySelector('.saps-count');
    if (c) c.textContent = n ? String(n) : '';
  }
  function markMenu() {
    var cur = page === 'index' ? view : page, items = drawer.querySelectorAll('[data-view]');
    for (var i = 0; i < items.length; i++) items[i].classList.toggle('current', items[i].getAttribute('data-view') === cur);
    var t = page === 'index' ? titles[view] : page === 'calendar' ? 'Calendar' : page === 'presents' ? 'SAPS Presents' : page === 'news' ? 'News' : page === 'submit' ? 'Submit a Flyer' : 'Pre-Sales';
    bar.querySelector('.saps-title').textContent = t;
  }
  updateMenuCount();

  var viewer = document.getElementById('viewer');
  function decorateViewer() {
    if (!viewer || getComputedStyle(viewer).display === 'none') return;
    var img = viewer.querySelector('img');
    if (!img) return;
    var old = viewer.querySelectorAll('.saps-actions, .saps-venue');
    for (var i = 0; i < old.length; i++) old[i].remove();
    var src = srcOf(img);
    if (!/^\d/.test(fileOfSrc(src))) return;
    var vb = venueBox(fileOfSrc(src));
    var dt = !wallDates() ? dateText(fileOfSrc(src)) : '';
    if (dt) {
      if (!vb) { vb = document.createElement('div'); vb.className = 'saps-venue'; }
      var dl = document.createElement('div'); dl.className = 'saps-vdate'; dl.textContent = dt;
      vb.insertBefore(dl, vb.firstChild);
    }
    if (vb) viewer.appendChild(vb);
    var b = makeBar(src, '', false);
    b.addEventListener('click', function (e) { e.stopPropagation(); });
    viewer.appendChild(b);
  }
  var viewerCtx = null;
  window.SAPS_openFlyer = function (file) {
    var day;
    try { day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { day = ''; }
    var list = ((window.SAPS_SHOWS || {})[day] || []).map(function (x) { return x[0]; });
    viewerCtx = list.indexOf(file) >= 0 ? list : [file];
    if (window.openViewer) window.openViewer('images/' + encodeURIComponent(file));
  };
  document.addEventListener('click', function (e) {
    var img = e.target && e.target.closest ? e.target.closest('img') : null;
    if (!img || (viewer && viewer.contains(img))) return;
    var box = img.closest('.saps-thumbs');
    viewerCtx = box ? [].map.call(box.querySelectorAll('img'), function (i) { return fileOfSrc(srcOf(i)); }) : null;
  }, true);
  function viewerList(cur) {
    if (viewerCtx && viewerCtx.indexOf(cur) >= 0) return viewerCtx;
    var lists = window.SAPS_viewerFiles ? [window.SAPS_viewerFiles()] : [];
    try { if (Array.isArray(filtered)) lists.push(filtered.map(function (f) { var i = imgOf(f); return i ? fileOfSrc(srcOf(i)) : ''; })); } catch (e) {}
    lists.push([].map.call(document.querySelectorAll('#sapsVenues .saps-thumb img'), function (i) { return fileOfSrc(srcOf(i)); }));
    lists.push([].map.call(document.querySelectorAll('#flyerWall .flyer img'), function (i) { return fileOfSrc(srcOf(i)); }));
    for (var k = 0; k < lists.length; k++) if (lists[k].indexOf(cur) >= 0) return lists[k];
    return [];
  }
  function viewerStep(d) {
    var vimg = viewer.querySelector('img'), src = srcOf(vimg), cur = fileOfSrc(src);
    var list = viewerList(cur), i = list.indexOf(cur), j = i + d;
    if (i < 0 || j < 0 || j >= list.length) return;
    var next = src.slice(0, src.lastIndexOf('/') + 1) + encodeURIComponent(list[j]).replace(/%2F/g, '/');
    window.openViewer(next);
    decorateViewer();
  }
  if (viewer) {
    var vImg = viewer.querySelector('img');
    if (vImg) {
      vImg.addEventListener('click', function (e) {
        e.stopPropagation();
        var r = vImg.getBoundingClientRect();
        viewerStep(e.clientX - r.left < r.width / 2 ? -1 : 1);
      });
      vImg.addEventListener('mousemove', function (e) {
        var r = vImg.getBoundingClientRect();
        vImg.style.cursor = e.clientX - r.left < r.width / 2 ? 'w-resize' : 'e-resize';
      });
    }
    document.addEventListener('keydown', function (e) {
      if (getComputedStyle(viewer).display === 'none') return;
      if (e.key === 'ArrowLeft') viewerStep(-1);
      if (e.key === 'ArrowRight') viewerStep(1);
    });
  }
  if (viewer && window.MutationObserver) {
    new MutationObserver(decorateViewer).observe(viewer, { attributes: true, attributeFilter: ['style'] });
  }
  if (viewer && typeof window.openViewer !== 'function') {
    window.openViewer = function (src) { viewer.querySelector('img').src = src; viewer.style.display = 'flex'; };
  }

  if (page === 'index') setupIndex();
  if (page === 'calendar') { filterCalendarAllAges(); setupCalendar(); }
  if (page === 'presales' || page === 'presents') filterPresalesAllAges();

  function filterCalendarAllAges() {
    if (!allAgesOnly() || typeof EVENTS === 'undefined' || !EVENTS) return;
    Object.keys(EVENTS).forEach(function (d) {
      EVENTS[d] = (EVENTS[d] || []).filter(function (it) { return it && it.img && allAgesOk(fileOfSrc(it.img)); });
    });
    [].forEach.call(document.querySelectorAll('.day[onclick]'), function (cell) {
      var m = /openDay\('([^']+)'\)/.exec(cell.getAttribute('onclick') || '');
      var count = cell.querySelector('.count');
      if (!m || !count) return;
      var n = (EVENTS[m[1]] || []).length;
      if (n) { count.textContent = String(n); return; }
      count.parentNode.removeChild(count);
      cell.classList.remove('has-events');
      if (!cell.classList.contains('today')) cell.classList.add('future-no-events');
    });
    addAllAgesNote(document.querySelector('.month') || document.body.firstElementChild);
  }

  function filterPresalesAllAges() {
    if (!allAgesOnly()) return;
    var cards = document.querySelectorAll('.card'), left = 0;
    [].forEach.call(cards, function (card) {
      var img = card.querySelector('img'), link = card.querySelector('a.ticket');
      if (img && cardAllAges(fileOfSrc(srcOf(img)), link ? link.getAttribute('href') : '')) left++;
      else card.parentNode.removeChild(card);
    });
    if (window.SAPS_paginate) window.SAPS_paginate();
    if (left) return;
    var note = addAllAgesNote(document.querySelector('.content') || document.querySelector('header'));
    if (note) note.textContent = page === 'presents' ? 'No all-ages SAPS Presents shows right now. Turn off "all-ages venues only" in Settings to see them all.' : 'No all-ages pre-sales right now. Turn off "all-ages venues only" in Settings to see every pre-sale.';
  }

  function cardAllAges(file, url) {
    if (venueOf(file)) return allAgesOk(file);
    var t = window.SAPS_TICKETS || {};
    return Object.keys(t).some(function (w) { return url && t[w] === url && allAgesOk(w); });
  }

  function addAllAgesNote(before) {
    if (!before || !before.parentNode) return null;
    var n = document.createElement('p');
    n.className = 'saps-aa-note';
    n.textContent = 'Showing all-ages venues only (change in Settings)';
    before.parentNode.insertBefore(n, before);
    return n;
  }
  markMenu();

  function setupIndex() {
    var ALL;
    try { ALL = flyers.slice(); } catch (e) { ALL = Array.prototype.slice.call(document.querySelectorAll('.flyer')); }
    window.__sapsAll = ALL;
    (function () {
      var onSite = {};
      ALL.forEach(function (f) { var i = imgOf(f); if (i) onSite[fileOfSrc(srcOf(i))] = true; });
      var gone = Object.keys(bookmarks).filter(function (f) { return !onSite[f]; });
      if (gone.length && ALL.length) { gone.forEach(function (f) { delete bookmarks[f]; }); saveBookmarks(); updateMenuCount(); }
    })();
    var wallParts = ['controls', 'counter', 'topNav', 'flyerWall', 'bottomNav'].map(function (id) {
      return document.getElementById(id) || document.querySelector('.' + id);
    }).filter(Boolean);
    var sel = document.getElementById('monthFilter');

    ALL.forEach(function (flyer) {
      var img = imgOf(flyer);
      if (!img) return;
      var src = srcOf(img), cap = flyer.querySelector('.caption'), full = cap ? cap.textContent.trim() : '';
      if (cap) cap.textContent = full.replace(/,?\s*\d{4}$/, '');
      flyer.appendChild(makeBar(src, full, true));
    });

    var oldRender = window.render;
    if (typeof oldRender === 'function') {
      window.render = function () {
        oldRender.apply(this, arguments);
        markPage();
      };
    }
    function markPage() {
      var p; try { p = currentPage; } catch (e) { p = 1; }
      var bs = document.querySelectorAll('.nav button');
      for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('saps-current', String(p) === bs[i].textContent.trim());
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.nav button')) setTimeout(function () { window.scrollTo(0, 0); }, 0);
    });

    var QUICK = [['today', 'Today'], ['tomorrow', 'Tomorrow'], ['weekend', 'This Weekend'], ['nextweekend', 'Next Weekend']];
    var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    function dayStart(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
    function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
    function quickRange(k) {
      var today = dayStart(new Date());
      if (k === 'today') return [today, today];
      if (k === 'tomorrow') { var t = addDays(today, 1); return [t, t]; }
      var dow = today.getDay(), sun = addDays(today, dow === 0 ? 0 : 7 - dow), fri = addDays(sun, -2);
      if (k === 'weekend') return [today > fri ? today : fri, sun];
      return [addDays(fri, 7), addDays(sun, 7)];
    }
    function flyerDate(f) {
      var img = imgOf(f), m = img && /^(\d{1,2})\.(\d{1,2})\.(\d{2,4})/.exec(fileOfSrc(srcOf(img)));
      if (!m) return null;
      var y = parseInt(m[3], 10);
      return new Date(y < 100 ? 2000 + y : y, parseInt(m[1], 10) - 1, parseInt(m[2], 10));
    }
    function shortDate(d) { return MONTHS[d.getMonth()] + ' ' + d.getDate(); }
    if (sel && !sel.querySelector('option[value="today"]')) {
      var first = sel.options.length && sel.options[0].value === '0' ? sel.options[1] : sel.options[0];
      QUICK.forEach(function (q) { var o = document.createElement('option'); o.value = q[0]; o.textContent = q[1]; sel.insertBefore(o, first); });
      var lo = document.createElement('option'); lo.value = 'latest'; lo.textContent = 'Latest Posts'; sel.insertBefore(lo, first);
      var line = document.createElement('option'); line.disabled = true; line.textContent = '\u2014\u2014\u2014\u2014\u2014\u2014';
      sel.insertBefore(line, first);
    }
    function counterText(n, what) {
      var c = document.getElementById('counter');
      if (!c) return;
      var label = view === 'bookmarks' ? (n === 1 ? ' bookmarked show' : ' bookmarked shows') : (n === 1 ? ' show' : ' shows');
      c.textContent = (n ? n : 'No') + label + (what ? ': ' + what : '') + (allAgesOnly() ? ' (all-ages venues only)' : '');
    }
    var wallEl0 = document.getElementById('flyerWall');
    function wallOrder(list) {
      if (!wallEl0) return;
      list.forEach(function (f) { if (f.parentNode === wallEl0) wallEl0.appendChild(f); });
    }
    function postedAt(f) { var p = window.SAPS_POSTED || {}, i = imgOf(f); return i ? p[fileOfSrc(srcOf(i))] || 0 : 0; }
    var mapWrap = document.createElement('div');
    mapWrap.className = 'saps-mapbox saps-wallmap saps-hidden';
    var mapFrame = null;
    var topNavEl = document.getElementById('topNav');
    if (topNavEl && topNavEl.parentNode) topNavEl.parentNode.insertBefore(mapWrap, topNavEl);
    function isoDay(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function laToday() {
      try {
        var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-');
        return new Date(+p[0], +p[1] - 1, +p[2]);
      } catch (e) { return dayStart(new Date()); }
    }
    function updateMap(v) {
      var r = null, label = 'Shows today';
      if (view === 'all') {
        if (v === '0' || v === '' || v == null) { var t = laToday(); r = [t, t]; }
        else if (/^(today|tomorrow|weekend|nextweekend)$/.test(v)) {
          r = quickRange(v);
          label = { today: 'Shows today', tomorrow: 'Shows tomorrow', weekend: 'Shows this weekend', nextweekend: 'Shows next weekend' }[v];
        }
      }
      var any = false;
      if (r) {
        for (var d = new Date(r[0]); d <= r[1] && !any; d.setDate(d.getDate() + 1)) {
          any = ((window.SAPS_SHOWS || {})[isoDay(d)] || []).some(function (x) { return !allAgesOnly() || allAgesOk(x[0]); });
        }
      }
      mapWrap.classList.toggle('saps-hidden', !any);
      if (!any) return;
      var src = 'map.html?embed=1&from=' + isoDay(r[0]) + '&to=' + isoDay(r[1]) + '&label=' + encodeURIComponent(label);
      if (!mapFrame) {
        mapFrame = document.createElement('iframe');
        mapFrame.title = 'Map of the shows';
        mapFrame.loading = 'lazy';
        mapWrap.appendChild(mapFrame);
      }
      if (mapFrame.getAttribute('src') !== src) mapFrame.setAttribute('src', src);
    }
    window.SAPS_openLink = function (url) { window.open(url, '_blank', 'noopener'); };
    function applyCurrent() {
      var v = sel ? sel.value : '0', list;
      try { list = flyers; } catch (e) { list = ALL; }
      updateMap(v);
      if (v === 'latest') {
        var sorted = list.slice().sort(function (a, b) { return postedAt(b) - postedAt(a); });
        wallOrder(sorted);
        try { filtered = sorted; currentPage = 1; window.render(); } catch (e) {}
        counterText(sorted.length, 'Latest Posts');
        return;
      }
      wallOrder(ALL);
      if (/^(today|tomorrow|weekend|nextweekend)$/.test(v)) {
        var r = quickRange(v), name = '';
        QUICK.forEach(function (q) { if (q[0] === v) name = q[1]; });
        var hits = list.filter(function (f) { var d = flyerDate(f); return d && d >= r[0] && d <= r[1]; });
        try { filtered = hits; currentPage = 1; window.render(); } catch (e) {}
        counterText(hits.length, name + (r[0].getTime() === r[1].getTime() ? ' (' + shortDate(r[0]) + ')' : ' (' + shortDate(r[0]) + ' \u2013 ' + shortDate(r[1]) + ')'));
        return;
      }
      var m = parseInt(v, 10) || 0;
      var hits2 = m ? list.filter(function (f) { return parseInt(f.getAttribute('data-month'), 10) === m; }) : list;
      try { filtered = hits2; currentPage = 1; window.render(); } catch (e) {}
      counterText(hits2.length, m ? sel.options[sel.selectedIndex].textContent : '');
    }
    if (sel) {
      window.addEventListener('change', function (e) {
        if (e.target !== sel) return;
        e.stopImmediatePropagation();
        applyCurrent();
      }, true);
    }

    function refreshBase() {
      var base = ALL.filter(function (f) {
        var file = fileOfSrc(srcOf(imgOf(f)));
        if (allAgesOnly() && !allAgesOk(file)) return false;
        if (view === 'bookmarks' && !bookmarks[file]) return false;
        return true;
      });
      try { flyers = base; } catch (e) {}
      ALL.forEach(function (f) { f.style.display = 'none'; });
      applyCurrent();
      var empty = document.getElementById('sapsEmpty');
      if (!empty) {
        empty = document.createElement('div');
        empty.id = 'sapsEmpty';
        empty.className = 'saps-empty saps-panel';
        var wall = document.getElementById('flyerWall');
        wall.parentNode.insertBefore(empty, wall);
      }
      empty.textContent = view === 'bookmarks' && !base.length ? 'No bookmarked shows yet. Tap the bookmark under a flyer to save it here.' : '';
      empty.classList.toggle('saps-hidden', !(view === 'bookmarks' && !base.length));
    }
    refreshBaseRef = refreshBase;

    var venuesPanel = document.createElement('div');
    venuesPanel.id = 'sapsVenues';
    venuesPanel.className = 'saps-panel saps-hidden';
    var settingsPanel = document.createElement('div');
    settingsPanel.id = 'sapsSettings';
    settingsPanel.className = 'saps-panel saps-hidden';
    var wallEl = document.getElementById('flyerWall');
    wallEl.parentNode.insertBefore(venuesPanel, wallEl.nextSibling);
    wallEl.parentNode.insertBefore(settingsPanel, venuesPanel.nextSibling);

    var pickedVenue = '', taggedVenue = '', venuePage = 1, VENUES_PER_PAGE = 10;
    function buildVenues() {
      var groups = {}, order = [];
      ALL.forEach(function (f) {
        var src = srcOf(imgOf(f)), file = fileOfSrc(src), v = venueOf(file);
        if (allAgesOnly() && !allAgesOk(file)) return;
        var k = v ? v.city + '|' + v.name : 'Unsorted|Unsorted';
        if (!groups[k]) { groups[k] = { v: v, flyers: [] }; order.push(k); }
        groups[k].flyers.push({ src: src, file: file, cap: (f.querySelector('.caption') || {}).textContent || '' });
      });
      // opened from a venue tag in a News post: show the venue even when it has nothing coming up
      var tv = taggedVenue && byKey[taggedVenue], tk = tv && tv.city + '|' + tv.name;
      if (tk && pickedVenue === tk && !groups[tk]) { groups[tk] = { v: tv, flyers: [] }; order.push(tk); }
      order.sort(function (a, b) {
        var ga = groups[a], gb = groups[b];
        var ca = ga.v ? cityOrder[ga.v.city] : 999, cb = gb.v ? cityOrder[gb.v.city] : 999;
        if (ca !== cb) return ca - cb;
        return key(ga.v ? ga.v.name : 'zzz').localeCompare(key(gb.v ? gb.v.name : 'zzz'));
      });
      var html = '<div class="saps-vpick"><select class="saps-select" id="sapsVenuePick"><option value="">All venues</option>';
      var lastCity = null;
      order.forEach(function (k) {
        var g = groups[k], city = g.v ? g.v.city : 'Unsorted';
        if (city !== lastCity) { if (lastCity !== null) html += '</optgroup>'; html += '<optgroup label="' + esc(city) + '">'; lastCity = city; }
        html += '<option value="' + esc(k) + '"' + (k === pickedVenue ? ' selected' : '') + '>' + esc(g.v ? g.v.name : 'Unsorted') + ' (' + g.flyers.length + ')</option>';
      });
      if (lastCity !== null) html += '</optgroup>';
      var single = !!(pickedVenue && groups[pickedVenue]);
      var pages = Math.max(1, Math.ceil(order.length / VENUES_PER_PAGE));
      if (venuePage > pages) venuePage = pages;
      var nav = '';
      if (!single && pages > 1) {
        nav = '<div class="nav saps-vnav">';
        for (var pi = 1; pi <= pages; pi++) nav += '<button type="button" data-page="' + pi + '"' + (pi === venuePage ? ' class="saps-current"' : '') + '>' + pi + '</button>';
        nav += '</div>';
      }
      html += '</select></div>' + nav + '<div id="sapsVenueList"></div>' + nav;
      venuesPanel.innerHTML = html;
      var list = venuesPanel.querySelector('#sapsVenueList');
      var shown = single ? [pickedVenue] : order.slice((venuePage - 1) * VENUES_PER_PAGE, venuePage * VENUES_PER_PAGE);
      [].forEach.call(venuesPanel.querySelectorAll('.saps-vnav button'), function (b) {
        b.addEventListener('click', function () {
          venuePage = +b.getAttribute('data-page');
          buildVenues();
          venuesPanel.scrollIntoView();
        });
      });
      if (!order.length) list.innerHTML = '<div class="saps-empty">No upcoming shows.</div>';
      var city = null;
      shown.forEach(function (k) {
        var g = groups[k], v = g.v, c = v ? v.city : 'Unsorted';
        if (c !== city) { var h = document.createElement('div'); h.className = 'saps-city'; h.textContent = c; list.appendChild(h); city = c; }
        var head = document.createElement('div');
        head.className = 'saps-vhead';
        var nm = document.createElement('div');
        nm.className = 'saps-vname';
        nm.innerHTML = esc(v ? v.name : 'Unsorted') +
          (!v ? '' : v.allAges === 'yes' ? '<span class="saps-vtag saps-aa">All ages</span>' :
            v.allAges === 'sometimes' ? '<span class="saps-vtag saps-some">Sometimes all ages</span>' :
            v.allAges === 'no' ? '<span class="saps-vtag saps-21">21+</span>' : '');
        head.appendChild(nm);
        if (v && v.address) head.appendChild(addressLink(v));
        if (v) {
          var links = document.createElement('div');
          links.className = 'saps-vlinks';
          [['Website', v.website], ['Instagram', v.instagram], ['Contact', v.contact]].forEach(function (l) {
            if (!l[1]) return;
            var a = document.createElement('a');
            a.textContent = l[0];
            a.href = l[1];
            if (l[1].indexOf('mailto:') !== 0) { a.target = '_blank'; a.rel = 'noopener'; }
            links.appendChild(a);
          });
          if (links.childNodes.length) head.appendChild(links);
        }
        list.appendChild(head);
        if (shown.length === 1 && v && mapQuery(v)) {
          var map = document.createElement('iframe');
          map.className = 'saps-map';
          map.loading = 'lazy';
          map.referrerPolicy = 'no-referrer-when-downgrade';
          map.title = 'Map of ' + v.name;
          map.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(mapQuery(v)) + '&z=16&output=embed';
          list.appendChild(map);
        }
        var grid = document.createElement('div');
        grid.className = 'saps-thumbs';
        g.flyers.forEach(function (fl) {
          var t = document.createElement('div');
          t.className = 'saps-thumb';
          t.innerHTML = '<img loading="lazy" alt="">' + '<div></div>';
          t.querySelector('img').src = fl.src;
          t.querySelector('div').textContent = fl.cap;
          t.addEventListener('click', function () { if (window.openViewer) window.openViewer(fl.src); });
          grid.appendChild(t);
        });
        list.appendChild(grid);
        if (!g.flyers.length) {
          var none = document.createElement('div');
          none.className = 'saps-empty';
          none.textContent = allAgesOnly() && v && v.allAges !== 'yes' && v.allAges !== 'sometimes'
            ? 'Shows here are hidden because "Show only all-ages venues" is on in Settings.' : 'No upcoming shows here right now.';
          list.appendChild(none);
        }
      });
      venuesPanel.querySelector('#sapsVenuePick').addEventListener('change', function (e) {
        pickedVenue = e.target.value;
        buildVenues();
        window.scrollTo(0, 0);
      });
    }

    function buildSettings() {
      var themeOpts = Object.keys(THEMES).map(function (t) { return '<option value="' + t + '"' + (t === theme() ? ' selected' : '') + '>' + THEMES[t].label + '</option>'; }).join('');
      var fontOpts = Object.keys(FONTS).map(function (f) { return '<option value="' + f + '"' + (f === font() ? ' selected' : '') + '>' + FONTS[f] + '</option>'; }).join('');
      settingsPanel.innerHTML = '<h2>Settings</h2>' +
        '<h3>Look</h3>' +
        '<label class="saps-row"><span>Theme</span><select class="saps-select" id="sapsTheme">' + themeOpts + '</select></label>' +
        '<label class="saps-row"><span>Font</span><select class="saps-select" id="sapsFont">' + fontOpts + '</select></label>' +
        '<h3>All Shows</h3>' +
        '<label class="saps-row"><span>Show buttons under flyers</span>' +
        '<input type="checkbox" id="sapsWallIcons"' + (wallIcons() ? ' checked' : '') + '></label>' +
        '<label class="saps-row"><span>Show dates under flyers</span>' +
        '<input type="checkbox" id="sapsWallDates"' + (wallDates() ? ' checked' : '') + '></label>' +
        '<h3>Venues</h3>' +
        '<label class="saps-row"><span>Show only all-ages venues</span>' +
        '<input type="checkbox" id="sapsAllAges"' + (allAgesOnly() ? ' checked' : '') + '></label>' +
        '<h3>Extras</h3>' +
        '<div class="saps-follow-row"><a class="saps-button saps-apk" href="' + APK + '" target="_blank" rel="noopener">Get The Android App</a>' + FOLLOW.map(function (f) { return '<a class="saps-button" href="' + f[1] + '" target="_blank" rel="noopener">' + f[0] + '</a>'; }).join('') +
        '<a class="saps-button" href="feed.xml" id="sapsRss">RSS Feed</a></div>' +
        '<h3>Support</h3>' +
        '<div class="saps-follow-row"><a class="saps-button saps-donate" href="' + DONATE + '" target="_blank" rel="noopener">' + svg(ICON.beer) + '<span>Donate</span></a></div>';
      settingsPanel.querySelector('#sapsTheme').addEventListener('change', function (e) { set('theme', e.target.value); applyLook(); });
      settingsPanel.querySelector('#sapsFont').addEventListener('change', function (e) { set('font', e.target.value); applyLook(); });
      settingsPanel.querySelector('#sapsRss').addEventListener('click', function (e) {
        e.preventDefault();
        var url = new URL('feed.xml', location.href).href;
        function done() { toast('Feed link copied \u2013 paste it into your RSS reader'); }
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt('RSS feed link:', url); });
        else prompt('RSS feed link:', url);
      });
      settingsPanel.querySelector('#sapsWallIcons').addEventListener('change', function (e) { set('wallIcons', e.target.checked ? '1' : '0'); applyLook(); });
      settingsPanel.querySelector('#sapsWallDates').addEventListener('change', function (e) { set('wallDates', e.target.checked ? '1' : '0'); applyLook(); });
      settingsPanel.querySelector('#sapsAllAges').addEventListener('change', function (e) { set('allAges', e.target.checked ? '1' : '0'); refreshBase(); updateMenuCount(); });
    }

    function showView() {
      var h = (location.hash || '').replace('#', '');
      var tag = /^venue=([a-z0-9]+)$/i.exec(h), tagged = tag && byKey[tag[1].toLowerCase()];
      if (tagged) { taggedVenue = tag[1].toLowerCase(); pickedVenue = tagged.city + '|' + tagged.name; }
      else if (taggedVenue) { taggedVenue = ''; pickedVenue = ''; }
      view = tag ? 'venues' : titles[h] ? h : 'all';
      var wall = view === 'all' || view === 'bookmarks';
      wallParts.forEach(function (el) { el.classList.toggle('saps-hidden', !wall); });
      venuesPanel.classList.toggle('saps-hidden', view !== 'venues');
      settingsPanel.classList.toggle('saps-hidden', view !== 'settings');
      if (wall) refreshBase(); else { var e = document.getElementById('sapsEmpty'); if (e) e.classList.add('saps-hidden'); mapWrap.classList.add('saps-hidden'); }
      if (view === 'venues') buildVenues();
      if (view === 'settings') buildSettings();
      markMenu();
      document.title = view === 'all' ? 'SEATTLE AREA PUNK SHOWS' : titles[view] + ' \u2013 Seattle Area Punk Shows';
    }
    window.addEventListener('hashchange', function () { showView(); window.scrollTo(0, 0); });
    showView();
  }
  function refreshBase() { if (refreshBaseRef) refreshBaseRef(); }

  function setupCalendar() {
    var modal = document.getElementById('modal'), carousel = document.getElementById('carousel');
    if (!modal || !carousel) return;
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'saps-close saps-hidden';
    close.setAttribute('aria-label', 'Close');
    close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>';
    document.body.appendChild(close);
    close.addEventListener('click', function () { modal.style.display = 'none'; close.classList.add('saps-hidden'); });
    var orig = window.openDay;
    if (typeof orig === 'function') {
      window.openDay = function (date) {
        orig.apply(this, arguments);
        var slides = carousel.querySelectorAll('.slide');
        for (var i = 0; i < slides.length; i++) {
          var img = slides[i].querySelector('img');
          if (!img) continue;
          var src = srcOf(img), file = fileOfSrc(src);
          var vb = venueBox(file);
          if (vb) slides[i].appendChild(vb);
          slides[i].appendChild(makeBar(src, '', true));
        }
        close.classList.toggle('saps-hidden', modal.style.display === 'none');
      };
    }
    modal.addEventListener('click', function (e) { if (e.target === modal) close.classList.add('saps-hidden'); });
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function ready() { root.classList.remove('saps-loading'); }
  if (document.fonts && document.fonts.ready && window.Promise) {
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 800); })]).then(ready, ready);
  } else {
    ready();
  }
})();
