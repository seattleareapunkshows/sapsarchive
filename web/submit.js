/* The "Book a Show" popup, and "Submit a Flyer": a popup over whatever page you're on (or the page itself, on submit.html). Turns the picture into a
   1600px wide .jpg in the browser, then sends it to SAPS to approve. */
(function () {
  if (window.SAPS_openSubmit) return;
  var $ = function (i) { return document.getElementById(i); }, WIDTH = 1600, MAX = 20 * 1024 * 1024, APP = window.SAPSApp;
  var ready = null, turn = 0, dialog = null, booking = null, showing = null, EMAIL = 'seattleareapunkshows@gmail.com', form = null, filled = {};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function key(n) { return String(n || '').toLowerCase().trim().replace(/^the\s+/, '').replace(/[^a-z0-9]/g, ''); }
  function cities() { return (window.SAPS_VENUES && window.SAPS_VENUES.cities) || []; }

  function markup() {
    return '<h2>Submit a Flyer</h2>' +
      '<form id="subForm">' +
      '<label class="sub-file"><img id="subPreview" alt="Your flyer" hidden><b id="subPick">Select an Image</b>' +
      '<input type="file" id="subFile" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"></label>' +
      '<p class="sub-note" id="subNote" role="status" hidden>Filled in from the file name. Check that it\'s right.</p>' +
      '<label>Date of the show<input type="date" id="subDate" required></label>' +
      '<label>Venue<select id="subVenue" required><option value="">Pick a venue</option>' +
      cities().map(function (c) {
        return '<optgroup label="' + esc(c.city) + '">' + c.venues.slice().sort(function (a, b) { return key(a.name) < key(b.name) ? -1 : 1; })
          .map(function (v) { return '<option>' + esc(v.name) + '</option>'; }).join('') + '</optgroup>';
      }).join('') + '<option value="*">Somewhere else...</option></select></label>' +
      '<label id="subOtherRow" hidden>Name of the venue<input id="subOther" maxlength="80" autocomplete="off"></label>' +
      '<label>Lineup <small>(optional)</small><input id="subLineup" maxlength="300" autocomplete="off" placeholder="Headliner, Support band, Opener"></label>' +
      '<label>Ticket link <small>(optional)</small><input id="subTickets" inputmode="url" maxlength="500" autocomplete="off" autocapitalize="none" placeholder="https://"></label>' +
      '<div class="sub-trap" aria-hidden="true"><label>Leave this empty<input id="subWebsite" tabindex="-1" autocomplete="off"></label></div>' +
      '<button id="subGo">Submit</button><p class="sub-msg" id="subMsg" role="alert"></p></form>' +
      '<p class="sub-done" id="subDone" role="status" hidden>Thanks for submitting! Your post is waiting to be approved.</p>';
  }

  // ---- "01.22.27 Headliner, Support band at Venue.jpg" and names close to it
  function near(a, b) {        // how many letters differ
    var row = [], i, j, prev, t;
    for (j = 0; j <= b.length; j++) row[j] = j;
    for (i = 1; i <= a.length; i++) {
      prev = row[0]; row[0] = i;
      for (j = 1; j <= b.length; j++) { t = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; }
    }
    return row[b.length];
  }
  function findVenue(text) {
    var k = key(text), best = null, score = 99;
    if (!k) return null;
    cities().forEach(function (c) {
      c.venues.forEach(function (v) {
        [v.name].concat(v.aliases || []).forEach(function (n) {
          var w = key(n), d = 99;
          if (w === k) d = 0;
          else if (w.length >= 5 && (k === w + key(c.city) || k === w + key(c.city) + 'wa')) d = 0.5;
          else if (w.length >= 6 && Math.abs(w.length - k.length) <= 2) { d = near(k, w); if (d > (w.length >= 9 ? 2 : 1)) d = 99; }
          if (d < score) { score = d; best = v.name; }
        });
      });
    });
    return best;
  }
  function cityVenue(text) {
    var hit = null;
    cities().forEach(function (c) { if (key(c.city) === key(text)) c.venues.forEach(function (v) { if (v.inCity) hit = v.name; }); });
    return hit;
  }
  function iso(y, m, d) {
    var t = new Date(y, m - 1, d);
    if (t.getMonth() !== m - 1 || t.getDate() !== d) return '';
    return y + '-' + ('0' + m).slice(-2) + '-' + ('0' + d).slice(-2);
  }
  function readName(name) {
    var n = String(name || '').replace(/(\.(jpe?g|png|webp))+$/i, '').replace(/[_;+]+/g, ' ').replace(/%20/g, ' ');
    if (n.trim().indexOf(' ') < 0) n = n.replace(/^(\d{1,4})-(\d{1,2})-(\d{1,4})-/, '$1.$2.$3 ').replace(/([a-z,])-(?=[a-z])/gi, '$1 ');
    n = n.replace(/\s+/g, ' ').trim().replace(/\s*(\(\d+\)|- copy|copy)$/i, '').trim();
    var out = {}, m, now = new Date(), t = today();
    if ((m = /^(20\d\d)[.\-\/ ](\d{1,2})[.\-\/ ](\d{1,2})(?!\d)/.exec(n))) out.date = iso(+m[1], +m[2], +m[3]);
    else if ((m = /^(\d{1,2})[.\-\/ ](\d{1,2})[.\-\/ ](20\d\d|\d\d)(?!\d)/.exec(n))) out.date = iso(m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[1], +m[2]);
    else if ((m = /^(\d{1,2})[.\-](\d{1,2})(?= \D)/.exec(n)) && /\s(at|@)\s/i.test(n)) {       // no year: the next time that day comes around
      out.date = iso(now.getFullYear(), +m[1], +m[2]);
      if (out.date && out.date < t) out.date = iso(now.getFullYear() + 1, +m[1], +m[2]);
    }
    if (m) n = n.slice(m[0].length).replace(/^[\s.,\-\u2013\u2014]+/, '');
    if (out.date && (out.date < t || +out.date.slice(0, 4) > now.getFullYear() + 3)) return {};
    var at = /^(?:(.*)\s)?(?:at|@)\s*(\S.*)$/i.exec(n), town = /^(?:(.*)\s)?in\s+([^,]+?)(?:,?\s+WA)?$/i.exec(n);
    var known = at && findVenue(at[2]), big = !known && town && cityVenue(town[2]), whole = !at && findVenue(n), bands = n;
    if (known) { out.venue = known; bands = at[1] || ''; }
    else if (big) { out.venue = big; bands = town[1] || ''; }
    else if (whole) { out.venue = whole; bands = ''; }
    else if (at && out.date && at[2].length <= 60) { out.other = at[2]; bands = at[1] || ''; }
    if (!out.date && !out.venue) return {};                                  // IMG_1234, "final flyer", and so on
    bands = bands.split(',').map(function (b) { return b.trim(); }).filter(Boolean).join(', ').replace(/[\s\-\u2013\u2014]+$/, '');
    if (/[a-z]/i.test(bands)) out.lineup = bands;
    return out;
  }
  window.SAPS_readFlyerName = readName;

  // only touches boxes that are empty or that an earlier file name filled in
  function put(id, v) {
    var el = $(id), was = filled[id];
    if (el.value && el.value !== was) return false;
    el.value = v || ''; filled[id] = el.value;
    return !!el.value;
  }
  function autofill(name) {
    var g = readName(name), any = put('subDate', g.date);
    any = put('subVenue', g.venue || (g.other ? '*' : '')) || any;
    if (g.other && $('subVenue').value === '*') put('subOther', g.other); else put('subOther', '');
    any = put('subLineup', g.lineup) || any;
    otherBox(false);
    $('subNote').hidden = !any;
  }
  function otherBox(focus) {
    var other = $('subVenue').value === '*';
    $('subOtherRow').hidden = !other; $('subOther').required = other;
    if (other && focus) $('subOther').focus();
  }

  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function say(text) { $('subMsg').textContent = text || ''; }

  // go by what's inside the file, not only its name
  function kind(file) {
    return new Promise(function (done, fail) {
      var r = new FileReader();
      r.onerror = function () { fail(new Error("That file couldn't be opened.")); };
      r.onload = function () {
        var b = new Uint8Array(r.result), s = String.fromCharCode.apply(null, b);
        done(b[0] === 0xFF && b[1] === 0xD8 ? 'jpg' : s.slice(1, 4) === 'PNG' ? 'png' : s.slice(0, 4) === 'RIFF' && s.slice(8, 12) === 'WEBP' ? 'webp' : '');
      };
      r.readAsArrayBuffer(file.slice(0, 16));
    });
  }

  function open(file) {
    return new Promise(function (done, fail) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { done(im); };
      im.onerror = function () { URL.revokeObjectURL(u); fail(new Error("That image couldn't be opened. It may be damaged.")); };
      im.src = u;
    });
  }

  function draw(src, w, h) {
    var c = document.createElement('canvas'), x;
    c.width = w; c.height = h; x = c.getContext('2d');
    if (!x) throw new Error('This image is too large for your device to resize.');
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);        // see-through parts of a .png turn white
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    x.drawImage(src, 0, 0, w, h);
    return c;
  }

  function convert(file) {
    if (file.size > MAX) return Promise.reject(new Error('That file is over 20 MB. Pick a smaller one.'));
    if (!/\.(jpe?g|png|webp)$/i.test(file.name || '') && !/^image\/(jpeg|png|webp)$/.test(file.type || '')) return Promise.reject(new Error('Only .jpg, .png and .webp images work here.'));
    return kind(file).then(function (k) {
      if (!k) throw new Error('Only .jpg, .png and .webp images work here.');
      return open(file);
    }).then(function (im) {
      var w = im.naturalWidth, h = im.naturalHeight;
      if (!w || !h || h / w > 5) throw new Error("That image is too tall and narrow to be a flyer.");
      var src = im, tall = Math.round(h * WIDTH / w);
      while (w > WIDTH * 2) { w = Math.round(w / 2); h = Math.round(h / 2); src = draw(src, w, h); }   // halving keeps small text sharp
      var c = draw(src, WIDTH, tall);
      URL.revokeObjectURL(im.src);
      return new Promise(function (done, fail) {
        c.toBlob(function (b) { if (b && b.type === 'image/jpeg') done(b); else fail(new Error("That image couldn't be resized on this device.")); }, 'image/jpeg', 0.9);
      });
    });
  }

  function base64(blob) {
    return new Promise(function (done, fail) {
      var r = new FileReader();
      r.onload = function () { done(String(r.result).split(',')[1]); };
      r.onerror = function () { fail(new Error("That image couldn't be read.")); };
      r.readAsDataURL(blob);
    });
  }


  function wire() {
    form = $('subForm'); ready = null; filled = {};
    $('subDate').min = today();
    $('subFile').addEventListener('change', function () {
      var f = this.files[0], mine = ++turn, box = $('subPreview');
      ready = null; say(''); box.hidden = true;
      if (!f) { $('subPick').textContent = 'Select an Image'; return; }
      autofill(f.name);
      $('subPick').textContent = 'Getting it ready...';
      convert(f).then(function (b) {
        if (mine !== turn) return;
        ready = b;
        if (box.src) URL.revokeObjectURL(box.src);
        box.src = URL.createObjectURL(b); box.hidden = false; $('subPick').textContent = 'Pick a different image';
      }).catch(function (e) {
        if (mine !== turn) return;
        $('subFile').value = ''; $('subPick').textContent = 'Select an Image'; say(e.message);
      });
    });

    $('subVenue').addEventListener('change', function () { otherBox(true); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!ready) { say($('subFile').files.length ? 'One moment, the image is still being prepared.' : 'Select an image first.'); return; }
      var go = $('subGo'), v = $('subVenue').value;
      go.disabled = true; go.textContent = 'Sending...'; say('');
      base64(ready).then(function (img) {
        return fetch(window.SAPS_SUBMIT, {
          method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ date: $('subDate').value, venue: v === '*' ? $('subOther').value : v, lineup: $('subLineup').value, tickets: $('subTickets').value, website: $('subWebsite').value, image: img })
        }).then(function (r) { return r.json(); }).catch(function () { throw new Error("It didn't go through. Check your connection and try again, or email the flyer to seattleareapunkshows@gmail.com."); });
      }).then(function (r) {
        if (!r.ok) throw new Error(r.error || 'Something went wrong. Please try again.');
        form.hidden = true; $('subDone').hidden = false;
        if (dialog) { var d = dialog; d.scrollTop = 0; setTimeout(function () { if (d.open) d.close(); }, 6000); } else window.scrollTo(0, 0);
      }).catch(function (x) { say(x.message); go.disabled = false; go.textContent = 'Submit'; });
    });
  }

  // the app shows some pages zoomed out, so a popup is scaled back up to a normal reading size there
  function fit() {
    if (!showing) return;
    var w = document.documentElement.clientWidth, z = APP ? Math.max(1, w / (window.screen.width || w)) : 1;
    if (z <= 1.15) z = 1;
    showing.style.zoom = z;
    showing.style.width = Math.min(showing.sapsWidth, Math.floor(w / z) - 20) + 'px';
    showing.style.maxHeight = Math.floor(window.innerHeight / z) - 24 + 'px';
  }

  function popup(name, width, inner, closed) {
    var d = document.createElement('dialog');
    if (!d.showModal) return null;
    d.className = 'saps-submit saps-pop';
    d.sapsWidth = width;
    d.setAttribute('aria-label', name);
    d.innerHTML = '<button type="button" class="sub-x" aria-label="Close">&#10005;</button>' + inner;
    document.body.appendChild(d);
    d.querySelector('.sub-x').addEventListener('click', function () { d.close(); });
    d.addEventListener('close', function () {
      showing = null;
      document.documentElement.classList.remove('saps-popped');
      window.removeEventListener('resize', fit);
      if (APP && APP.overlay) APP.overlay(false);
      if (closed) closed();
    });
    return d;
  }

  function show(d) {
    if (d.open) return true;
    if (showing) showing.close();
    d.showModal(); showing = d; fit(); window.addEventListener('resize', fit);
    document.documentElement.classList.add('saps-popped');
    if (APP && APP.overlay) APP.overlay(true);
    var back = window.sapsCloseOverlay;                                       // the app's Back button closes the popup first
    if (APP && !(back && back.sub)) {
      window.sapsCloseOverlay = function () { if (showing) { showing.close(); return true; } return back ? back() : false; };
      window.sapsCloseOverlay.sub = true;
    }
    return true;
  }

  window.SAPS_openSubmit = function () {
    if (!window.SAPS_SUBMIT) return false;
    if ($('subHere')) { window.scrollTo(0, 0); return true; }
    if (!dialog) {
      dialog = popup('Submit a Flyer', 620, markup(), function () {
        if (!$('subDone').hidden) { dialog.remove(); dialog = null; }          // sent, so the next one starts fresh
      });
      if (!dialog) return false;
      wire();
    }
    return show(dialog);
  };

  // ---- "Book a Show"
  window.SAPS_openBooking = function () {
    if (!booking) {
      booking = popup('Book a Show', 440,
        '<h2>ABOUT</h2><p>Seattle Area Punk Shows is more than just a local showlist, we do event organizing, logo, album, and flyer commissions too! ' +
        'With 17 years experience helping artists, venues, promoters, and fans in the DIY punk scene get connected.</p>' +
        '<h2>CONTACT</h2><p>If you would like to contact SAPS for event bookings, collaborations or commissions send an email to <span class="book-mail">' + EMAIL + '</span></p>' +
        '<a class="book-go" href="mailto:' + EMAIL + '?subject=' + encodeURIComponent('Booking') + '">Contact</a>');
      if (!booking) return false;
      booking.classList.add('saps-book');
    }
    return show(booking);
  };

  function here() { var el = $('subHere'); if (el && !$('subForm')) { el.innerHTML = markup(); wire(); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', here); else here();
})();
