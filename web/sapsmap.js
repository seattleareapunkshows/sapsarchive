(function () {
  var params = new URLSearchParams(location.search);
  var VENUES = window.SAPS_VENUES || { cities: [] };
  var GEO = window.SAPS_GEO || {};
  var SHOWS = window.SAPS_SHOWS || {};
  var TICKETS = window.SAPS_TICKETS || {};
  var THEMES = { green: '#92dd3b', leopard: '#ff2e63', blue: '#3bcfe0', red: '#e04d3c', yellow: '#e0ce3c', black: '#ffffff' };

  function stored(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var accent = params.get('accent') ? '#' + params.get('accent').replace(/[^0-9a-f]/gi, '') : THEMES[stored('saps.theme') || 'green'] || THEMES.green;
  var allAgesOnly = params.get('allages') ? params.get('allages') === '1' : stored('saps.allAges') === '1';
  document.documentElement.style.setProperty('--acc', accent);
  if (params.get('embed') === '1') document.documentElement.classList.add('embed');

  function today() {
    var q = params.get('date');
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function img(folder, file) { return folder + '/' + encodeURIComponent(file); }

  var byName = {};
  VENUES.cities.forEach(function (c) { c.venues.forEach(function (v) { v.city = c.city; byName[v.name] = v; }); });

  function address(v) {
    var a = (v.address || '').replace(/\s*\([^)]*\)/g, '');
    return a + ', ' + v.city;
  }
  function directions(v) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address(v) + ', WA');
  }

  var day = today();
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var days = [day];
  var from = params.get('from'), to = params.get('to');
  if (from && to && /^\d{4}-\d{2}-\d{2}$/.test(from) && /^\d{4}-\d{2}-\d{2}$/.test(to) && from <= to) {
    days = [];
    for (var cur = new Date(from + 'T12:00:00'); iso(cur) <= to && days.length < 31; cur.setDate(cur.getDate() + 1)) days.push(iso(cur));
    day = days[0];
  }
  var groups = {}, order = [];
  days.forEach(function (dd) { (SHOWS[dd] || []).forEach(function (s) {
    var v = byName[s[1]], pos = GEO[s[1]];
    if (!v || !pos) return;
    if (allAgesOnly && v.allAges === 'no') return;
    if (!groups[v.name]) { groups[v.name] = { v: v, pos: pos, files: [] }; order.push(v.name); }
    groups[v.name].files.push(s[0]);
  }); });

  var map = window.SAPS_MAP = L.map('map', { zoomControl: true, scrollWheelZoom: false, attributionControl: true, maxZoom: 18 });
  var OSM = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
  if (window.SAPS_MAP_KEY) {
    L.tileLayer('https://basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png?key=' + encodeURIComponent(window.SAPS_MAP_KEY), {
      maxZoom: 19,
      attribution: OSM + ', &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener">CARTO</a>'
    }).addTo(map);
  } else {
    document.documentElement.classList.add('light-map');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: OSM }).addTo(map);
  }
  map.on('click focus', function () { map.scrollWheelZoom.enable(); });
  map.getContainer().addEventListener('mouseleave', function () { map.scrollWheelZoom.disable(); });

  function openFlyer(file) {
    try {
      if (window.SAPSMapHost && window.SAPSMapHost.openFlyer) { window.SAPSMapHost.openFlyer(file); return; }
    } catch (e) {}
    try {
      if (window.parent !== window && window.parent.SAPS_openFlyer) { window.parent.SAPS_openFlyer(file); return; }
    } catch (e) {}
    window.open(img('images', file), '_blank', 'noopener');
  }
  function openLink(url) {
    try {
      if (window.parent !== window && window.parent.SAPS_openLink) { window.parent.SAPS_openLink(url); return; }
    } catch (e) {}
    try {
      if (window.SAPSMapHost && window.SAPSMapHost.openLink) { window.SAPSMapHost.openLink(url); return; }
    } catch (e) {}
    window.open(url, '_blank', 'noopener');
  }

  var bounds = [];
  var cluster = L.markerClusterGroup({
    maxClusterRadius: 44, showCoverageOnHover: false, spiderfyOnMaxZoom: true, removeOutsideVisibleBounds: false,
    spiderfyDistanceMultiplier: 2.2,
    iconCreateFunction: function (c) {
      var ms = c.getAllChildMarkers(), total = 0;
      ms.forEach(function (m) { total += m.options.shows || 1; });
      var html = '<div class="pin group"><img src="' + esc(ms[0].options.thumb) + '" alt=""><span class="count">' + total + '</span></div>';
      return L.divIcon({ className: 'pin-wrap', html: html, iconSize: [48, 70], iconAnchor: [24, 70] });
    }
  });
  order.forEach(function (name) {
    var g = groups[name], n = g.files.length;
    var html = '<div class="pin' + (g.v.allAges === 'yes' ? ' aa' : '') + '"><img src="' + esc(img('thumbs', g.files[0])) + '" alt="">' +
      (n > 1 ? '<span class="count">' + n + '</span>' : '') + '</div>';
    var icon = L.divIcon({ className: 'pin-wrap', html: html, iconSize: [48, 70], iconAnchor: [24, 70], popupAnchor: [0, -66] });
    var m = L.marker(g.pos, { icon: icon, title: name, riseOnHover: true, shows: n, thumb: img('thumbs', g.files[0]) });
    cluster.addLayer(m);
    var pop = '<div class="pop"><div class="vname">' + esc(name) + '</div>' +
      '<a class="addr" href="' + esc(directions(g.v)) + '" data-link="1">' + esc(address(g.v)) + '</a>' +
      (g.v.allAges === 'yes' ? '<span class="tag aa">All ages</span>' : g.v.allAges === 'sometimes' ? '<span class="tag some">Sometimes all ages</span>' : '<span class="tag r21">21+</span>') +
      '<div class="flyers">' + g.files.map(function (f) {
        var t = TICKETS[f];
        return '<div class="fl"><img src="' + esc(img('thumbs', f)) + '" data-file="' + esc(f) + '" alt="">' +
          (t ? '<a class="tix" href="' + esc(t) + '" data-link="1">TICKETS</a>' : '') + '</div>';
      }).join('') + '</div></div>';
    m.bindPopup(pop, { maxWidth: 300, minWidth: 200, autoPanPadding: [20, 60] });
    bounds.push(g.pos);
  });

  map.addLayer(cluster);

  map.on('popupclose', function () { map.getContainer().classList.remove('has-popup'); });
  map.on('popupopen', function (e) {
    map.getContainer().classList.add('has-popup');
    var el = e.popup.getElement();
    [].forEach.call(el.querySelectorAll('img[data-file]'), function (i) {
      i.addEventListener('click', function () { openFlyer(i.getAttribute('data-file')); });
    });
    [].forEach.call(el.querySelectorAll('a[data-link]'), function (a) {
      a.addEventListener('click', function (ev) { ev.preventDefault(); openLink(a.href); });
    });
  });

  var label = L.control({ position: 'bottomleft' });
  label.onAdd = function () {
    var d = new Date(day + 'T12:00:00');
    var nice = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    if (days.length > 1) {
      var opt = { weekday: 'short', month: 'short', day: 'numeric' };
      nice = d.toLocaleDateString('en-US', opt) + ' \u2013 ' + new Date(days[days.length - 1] + 'T12:00:00').toLocaleDateString('en-US', opt);
    }
    var heading = (params.get('label') || 'Shows today').slice(0, 40);
    var shows = order.reduce(function (a, k) { return a + groups[k].files.length; }, 0);
    var missing = days.reduce(function (a, dd) { return a.concat((window.SAPS_UNPLACED || {})[dd] || []); }, []).filter(function (n, i, arr) { return arr.indexOf(n) === i; });
    var note = '';
    if (missing.length) {
      note = '<em>' + (Object.keys(GEO).length ? 'Not on the map yet: ' + esc(missing.join(', ')) :
        'Venue locations haven\'t been looked up yet') + '</em>';
    }
    var div = L.DomUtil.create('div', 'title');
    div.innerHTML = '<b>' + esc(heading) + '</b><span>' + esc(nice) + (shows ? ' &middot; ' + shows + (shows === 1 ? ' show' : ' shows') : '') + '</span>' +
      (shows || missing.length ? '' : '<em>No shows on the map ' + (days.length > 1 ? 'for these days' : 'today') + (allAgesOnly ? ' at all-ages venues' : '') + '</em>') + note;
    L.DomEvent.disableClickPropagation(div);
    return div;
  };
  label.addTo(map);

  if (params.get('embed') === '1' && params.get('app') !== '1') {
    var full = L.control({ position: 'topright' });
    full.onAdd = function () {
      var a = L.DomUtil.create('a', 'full');
      a.href = 'map.html' + location.search.replace(/([?&])(embed|app)=1&?/g, '$1').replace(/[?&]$/, '');
      a.target = '_blank';
      a.title = 'Open the map full screen';
      a.innerHTML = '&#x26F6;';
      return a;
    };
    full.addTo(map);
  }

  if (bounds.length > 1) map.fitBounds(bounds, { paddingTopLeft: [50, 80], paddingBottomRight: [50, 90], maxZoom: 13 });
  else if (bounds.length === 1) map.setView(bounds[0], 14);
  else map.setView([47.55, -122.3], 9);
})();
