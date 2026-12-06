// KOMA demo site – student project. No data is sent anywhere.
(function () {
  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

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
      say('Added to cart – ' + btn.getAttribute('data-add-to-cart') + ' (demo)');
    });
  });

  // Insert finder
  var pages = { 'wingspan': 'wingspan.html' };
  var known = ['splendor', 'terraforming mars', 'ticket to ride', 'les aventuriers du rail', 'cascadia', 'ark nova', 'azul', 'everdell', '7 wonders duel', 'root'];
  var form = document.getElementById('finder');
  if (form) {
    var input = form.querySelector('input');
    var msg = document.getElementById('finder-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim().toLowerCase();
      if (!q) { msg.textContent = 'Type the name of your game, for example “Wingspan”.'; input.focus(); return; }
      var hit = Object.keys(pages).filter(function (k) { return q.indexOf(k) !== -1 || k.indexOf(q) !== -1; })[0];
      if (hit) { window.location.href = pages[hit]; return; }
      var soon = known.filter(function (k) { return q.indexOf(k) !== -1 || k.indexOf(q) !== -1; })[0];
      msg.textContent = soon
        ? 'Good news: an insert for this game is in our range. Only the Wingspan page is built in this demo.'
        : 'No insert for this game yet. Leave your email below and we will tell you when it is ready.';
    });
  }

  // Gallery toggle (product page)
  var tabs = document.querySelectorAll('[data-view]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var view = tab.getAttribute('data-view');
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', String(t === tab)); });
      document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== view; });
    });
  });

  // Newsletter (nothing is sent)
  var news = document.getElementById('newsletter');
  if (news) {
    news.addEventListener('submit', function (e) {
      e.preventDefault();
      var consent = news.querySelector('input[type=checkbox]');
      if (!consent.checked) { say('Please tick the box to agree to receive emails.'); consent.focus(); return; }
      news.reset();
      say('Thank you! (demo: no email was saved)');
    });
  }

  // Referral link copy
  var ref = document.querySelector('[data-copy]');
  if (ref) {
    ref.addEventListener('click', function () {
      var text = ref.getAttribute('data-copy');
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
      say('Referral link copied (demo)');
    });
  }

  // Cookie consent: analytics would only load after "Accept" (none in this demo)
  var cookie = document.querySelector('.cookie');
  if (cookie && !store('koma-consent')) cookie.hidden = false;
  document.querySelectorAll('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () {
      store('koma-consent', b.getAttribute('data-consent'));
      cookie.hidden = true;
      say(b.getAttribute('data-consent') === 'accept' ? 'Analytics accepted (demo)' : 'Only essential cookies (demo)');
    });
  });
})();
