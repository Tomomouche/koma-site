// KOMA demo site – student project. No data is sent anywhere.
(function () {
  var ROOT = document.body.getAttribute('data-root') || '';
  var PAGES = document.body.getAttribute('data-pages') || '';
  var CATALOG = window.KOMA_CATALOG || [];
  var FR = document.documentElement.lang === 'fr';
  var TXT = FR ? {
    added: 'Ajouté au panier – ', demo: ' (démo)', fits: 'Compatible : ', none: 'Pas encore d’insert pour ce jeu. ', notify: 'Être prévenu',
    type: 'Tapez le nom de votre jeu, par exemple « Wingspan ».', noneLong: 'Pas encore d’insert pour ce jeu. Laissez votre e-mail ci-dessous et nous vous préviendrons.',
    inserts: function (n) { return n + ' insert' + (n > 1 ? 's' : ''); }, reviews: function (n) { return n + ' avis exemple' + (n > 1 ? 's' : ''); },
    play: 'Relancer', pause: 'Mettre en pause', reviewThanks: 'Merci ! (démo : l’avis n’a pas été enregistré)', consent: 'Cochez la case pour accepter de recevoir des e-mails.',
    newsThanks: 'Merci ! (démo : aucun e-mail enregistré)', copied: 'Lien de parrainage copié (démo)', accepted: 'Mesure d’audience acceptée (démo)', essential: 'Cookies essentiels uniquement (démo)'
  } : {
    added: 'Added to cart – ', demo: ' (demo)', fits: 'Fits ', none: 'No insert for this game yet. ', notify: 'Get notified',
    type: 'Type the name of your game, for example “Wingspan”.', noneLong: 'No insert for this game yet. Leave your email below and we will tell you when it is ready.',
    inserts: function (n) { return n + ' insert' + (n === 1 ? '' : 's'); }, reviews: function (n) { return n + ' sample review' + (n === 1 ? '' : 's'); },
    play: 'Play animation', pause: 'Pause animation', reviewThanks: 'Thank you! (demo: the review was not saved)', consent: 'Please tick the box to agree to receive emails.',
    newsThanks: 'Thank you! (demo: no email was saved)', copied: 'Referral link copied (demo)', accepted: 'Analytics accepted (demo)', essential: 'Only essential cookies (demo)'
  };

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
  }
  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function match(q) {
    q = norm(q);
    if (!q) return [];
    var scored = [];
    CATALOG.forEach(function (g) {
      var names = [g.name, g.name_fr].concat(g.aliases).map(norm);
      var best = 0;
      names.forEach(function (n) {
        if (n === q) best = Math.max(best, 3);
        else if (n.indexOf(q) === 0) best = Math.max(best, 2);
        else if (n.indexOf(q) !== -1 || (q.length > 3 && q.indexOf(n) !== -1)) best = Math.max(best, 1);
      });
      if (best) scored.push({ g: g, s: best });
    });
    scored.sort(function (a, b) { return b.s - a.s; });
    return scored.map(function (x) { return x.g; });
  }
  function url(g) { return PAGES + 'inserts/' + g.slug + '.html'; }
  function price(n) { return FR ? n + ' €' : '€' + n; }

  // Toast
  var toast = document.querySelector('.toast');
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(say.t);
    say.t = setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }

  // Cart counter
  var count = parseInt(store('koma-cart') || '0', 10) || 0;
  function renderCart() {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = count; });
  }
  renderCart();
  document.querySelectorAll('[data-add-to-cart]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      count += 1;
      store('koma-cart', String(count));
      renderCart();
      say(TXT.added + btn.getAttribute('data-add-to-cart') + TXT.demo);
    });
  });

  // Insert finder with live suggestions
  var form = document.getElementById('finder');
  if (form) {
    var input = form.querySelector('input');
    var list = document.getElementById('suggest');
    var msg = document.getElementById('finder-msg');
    var active = -1;
    function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; }
    function render() {
      var res = match(input.value).slice(0, 5);
      msg.textContent = '';
      list.innerHTML = '';
      if (!input.value.trim()) { close(); return; }
      if (!res.length) {
        list.innerHTML = '<li class="suggest-none">' + TXT.none + '<a href="' + PAGES + 'index.html#newsletter-section">' + TXT.notify + '</a></li>';
      } else {
        res.forEach(function (g, i) {
          var li = document.createElement('li');
          li.setAttribute('role', 'option');
          li.id = 'opt-' + g.slug;
          li.innerHTML = '<a href="' + url(g) + '"><img src="' + ROOT + 'assets/img/' + g.slug + '.svg" alt="" width="64" height="58"><span><b></b><small></small></span><em>' + price(g.price) + '</em></a>';
          li.querySelector('b').textContent = FR ? g.name_fr : g.name;
          li.querySelector('small').textContent = TXT.fits + (FR ? g.fits_fr : g.fits);
          list.appendChild(li);
        });
      }
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }
    function highlight(i) {
      var opts = list.querySelectorAll('[role=option]');
      if (!opts.length) return;
      active = (i + opts.length) % opts.length;
      opts.forEach(function (o, k) { o.classList.toggle('active', k === active); o.setAttribute('aria-selected', String(k === active)); });
      input.setAttribute('aria-activedescendant', opts[active].id);
    }
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (input.value.trim()) render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) render(); highlight(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); highlight(active - 1); }
      else if (e.key === 'Escape') { close(); }
    });
    document.addEventListener('click', function (e) { if (!form.contains(e.target)) close(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var opts = list.querySelectorAll('[role=option] a');
      if (active >= 0 && opts[active]) { window.location.href = opts[active].getAttribute('href'); return; }
      var res = match(input.value);
      if (!input.value.trim()) { msg.textContent = TXT.type; input.focus(); return; }
      if (res.length) { window.location.href = url(res[0]); return; }
      close();
      msg.textContent = TXT.noneLong;
    });
  }

  // Shop filters
  var grid = document.getElementById('shop-grid');
  if (grid) {
    var search = document.getElementById('shop-search');
    var chips = document.querySelectorAll('.chip');
    var tier = 'all';
    function apply() {
      var q = norm(search.value), shown = 0;
      grid.querySelectorAll('.product-card').forEach(function (c) {
        var ok = (tier === 'all' || c.getAttribute('data-tier') === tier) && (!q || norm(c.getAttribute('data-name')).indexOf(q) !== -1);
        c.hidden = !ok; if (ok) shown++;
      });
      document.getElementById('shop-count').textContent = TXT.inserts(shown);
      document.getElementById('shop-empty').hidden = shown > 0;
    }
    search.addEventListener('input', apply);
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        tier = ch.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === ch)); });
        apply();
      });
    });
    apply();
  }

  // Review filter
  var rf = document.getElementById('review-filter');
  if (rf) {
    rf.addEventListener('change', function () {
      var v = rf.value, n = 0;
      document.querySelectorAll('#review-grid .review').forEach(function (r) {
        var ok = v === 'all' || r.getAttribute('data-game') === v;
        r.hidden = !ok; if (ok) n++;
      });
      document.getElementById('review-count').textContent = TXT.reviews(n);
    });
  }

  // Product tabs
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = box.querySelectorAll('[role=tab]');
    function open(name, focus) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-tab') === name;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        if (on && focus) t.focus();
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { open(t.getAttribute('data-tab')); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          var j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
          open(tabs[j].getAttribute('data-tab'), true);
        }
      });
    });
    document.querySelectorAll('[data-open-tab]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        open(a.getAttribute('data-open-tab'));
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  });

  // Gallery toggle (product page)
  var views = document.querySelectorAll('[data-view]');
  views.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var view = tab.getAttribute('data-view');
      views.forEach(function (t) { t.setAttribute('aria-pressed', String(t === tab)); });
      document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== view; });
    });
  });

  // Pause / play the before-after animation
  document.querySelectorAll('[data-anim]').forEach(function (b) {
    b.addEventListener('click', function () {
      var svg = document.getElementById(b.getAttribute('data-anim'));
      var paused = svg.classList.toggle('paused');
      b.setAttribute('aria-pressed', String(paused));
      b.textContent = paused ? TXT.play : TXT.pause;
    });
  });

  // Review form (nothing is saved)
  document.querySelectorAll('[data-review-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); f.reset(); say(TXT.reviewThanks); });
  });

  // Newsletter (nothing is sent)
  var news = document.getElementById('newsletter');
  if (news) {
    news.addEventListener('submit', function (e) {
      e.preventDefault();
      var consent = news.querySelector('input[type=checkbox]');
      if (!consent.checked) { say(TXT.consent); consent.focus(); return; }
      news.reset();
      say(TXT.newsThanks);
    });
  }

  // Referral link copy
  var ref = document.querySelector('[data-copy]');
  if (ref) {
    ref.addEventListener('click', function () {
      var text = ref.getAttribute('data-copy');
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
      say(TXT.copied);
    });
  }

  // Cookie consent: analytics would only load after "Accept" (none in this demo)
  var cookie = document.querySelector('.cookie');
  if (cookie && !store('koma-consent')) cookie.hidden = false;
  document.querySelectorAll('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () {
      store('koma-consent', b.getAttribute('data-consent'));
      cookie.hidden = true;
      say(b.getAttribute('data-consent') === 'accept' ? TXT.accepted : TXT.essential);
    });
  });
})();
