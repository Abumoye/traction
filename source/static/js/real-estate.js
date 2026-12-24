/* Traction Properties: /real-estate/ pages.
   Menus (area list and Buy/Rent, mobile menu), the property photo gallery,
   the list filters and the "I want to" finder on the hub. No libraries. */
(function () {
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---- menus ----
  var mbtn = $('.re-mbtn'), nav = $('.re-nav');
  if (mbtn && nav) {
    mbtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  $$('.re-dd > .re-ddb').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var dd = b.parentNode, was = dd.classList.contains('open');
      $$('.re-dd.open').forEach(function (d) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', 'false'); });
      if (!was) { dd.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('.re-dd')) return;
    $$('.re-dd.open').forEach(function (d) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.re-dd.open').forEach(function (d) { d.classList.remove('open'); });
  });

  // ---- gallery ----
  var main = $('#reGalMain');
  if (main) {
    $$('.re-gal-th button').forEach(function (b) {
      b.addEventListener('click', function () {
        main.src = b.getAttribute('data-src');
        main.alt = b.getAttribute('data-alt');
        $$('.re-gal-th button').forEach(function (x) { x.classList.remove('on'); x.removeAttribute('aria-current'); });
        b.classList.add('on'); b.setAttribute('aria-current', 'true');
      });
    });
  }

  // ---- list filters ----
  var list = $('#reList');
  if (list) {
    var cards = $$('.re-pcard', list);
    var fBeds = $('#reFBeds'), fType = $('#reFType'), fSort = $('#reFSort');
    var countEl = $('#reCount'), emptyEl = $('#reEmpty');
    var total = cards.length;
    var apply = function () {
      var beds = fBeds ? fBeds.value : '', type = fType ? fType.value : '';
      var shown = 0;
      cards.forEach(function (c) {
        var ok = true;
        if (beds) ok = ok && (c.getAttribute('data-beds') || '').split(',').indexOf(beds) > -1;
        if (type) ok = ok && c.getAttribute('data-type') === type;
        c.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      if (fSort) {
        var v = fSort.value;
        var sorted = cards.slice().sort(function (a, b) {
          var pa = parseFloat(a.getAttribute('data-price')) || 0, pb = parseFloat(b.getAttribute('data-price')) || 0;
          if (v === 'low' || v === 'high') {
            if (!pa && !pb) return 0;
            if (!pa) return 1;
            if (!pb) return -1;
            return v === 'low' ? pa - pb : pb - pa;
          }
          var la = a.getAttribute('data-listed') || '', lb = b.getAttribute('data-listed') || '';
          if (la === lb) return (a.getAttribute('data-i') | 0) - (b.getAttribute('data-i') | 0);
          return la < lb ? 1 : -1;
        });
        sorted.forEach(function (c) { list.appendChild(c); });
      }
      if (countEl) countEl.textContent = shown === total ? total + (total === 1 ? ' property' : ' properties') : shown + ' of ' + total + ' properties';
      if (emptyEl) emptyEl.style.display = shown ? 'none' : 'block';
    };
    [fBeds, fType, fSort].forEach(function (f) { if (f) f.addEventListener('change', apply); });
    apply();
  }

  // ---- hub finder ----
  var finder = $('#reFinder');
  if (finder) {
    var data = {};
    try { data = JSON.parse($('#reFinderData').textContent); } catch (e) { data = {}; }
    var want = $('#reWant'), area = $('#reArea');
    var paths = { rent: 'rent/', land: 'buy/land/', homes: 'buy/homes/' };
    var refill = function () {
      var kind = want.value, keep = area.value;
      area.innerHTML = '';
      var any = document.createElement('option'); any.value = ''; any.textContent = 'Any area'; area.appendChild(any);
      (data.areas || []).forEach(function (a) {
        if ((a.kinds || []).indexOf(kind) < 0) return;
        var o = document.createElement('option'); o.value = a.slug; o.textContent = a.name; area.appendChild(o);
      });
      area.value = keep;
      if (area.value !== keep) area.value = '';
    };
    want.addEventListener('change', refill);
    refill();
    finder.addEventListener('submit', function (e) {
      e.preventDefault();
      var url = '/real-estate/' + (area.value ? area.value + '/' : '') + paths[want.value];
      window.location.href = url;
    });
  }
})();
