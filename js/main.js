/* Bluewire Tech: site script */

document.addEventListener('DOMContentLoaded', () => {
  // Settings
  const CART_KEY = 'bluewire-cart';
  const FREE_SHIPPING = 50;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Helpers
  const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '$' + n.toFixed(n % 1 ? 2 : 0);

  const showToast = (el) => window.bootstrap && bootstrap.Toast.getOrCreateInstance(el, { delay: 3500 }).show();
  const showModal = (el) => window.bootstrap && bootstrap.Modal.getOrCreateInstance(el).show();

  const scrollToElement = (el) => el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

  /* ===== Cart ===== */

  const cartList = document.getElementById('cartList');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFoot = document.getElementById('cartFoot');

  // Load cart
  function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch { return []; }
  }
  let cart = readCart();

  // Save cart
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { }
    renderCart();
  }

  // Draw cart
  function renderCart() {
    const count = cart.reduce((n, item) => n + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    document.querySelectorAll('.cart-count').forEach((el) => { el.textContent = count; });

    cartEmpty.hidden = cart.length > 0;
    cartFoot.hidden = cart.length === 0;

    cartList.innerHTML = cart.map((item) => `
      <li class="cart-item" data-id="${esc(item.id)}">
        <img class="cart-thumb" src="${esc(item.img)}" alt="">
        <div>
          <p class="cart-name">${esc(item.name)}</p>
          <p class="cart-price">${money(item.price)}</p>
          <div class="qty" role="group" aria-label="Quantity of ${esc(item.name)}">
            <button type="button" data-qty="-1" aria-label="One less">&minus;</button>
            <span>${item.qty}</span>
            <button type="button" data-qty="1" aria-label="One more">+</button>
          </div>
        </div>
        <button type="button" class="cart-remove" data-remove aria-label="Remove ${esc(item.name)} from the cart">&times;</button>
      </li>`).join('');

    document.getElementById('cartTotal').textContent = money(total);
    const left = FREE_SHIPPING - total;
    document.getElementById('shipMessage').textContent =
      left > 0 ? `Add ${money(left)} more for free shipping.` : 'You have free shipping!';
    document.getElementById('shipMeter').style.width = Math.min(100, (total / FREE_SHIPPING) * 100) + '%';
  }

  // Add item to cart
  function addToCart(card) {
    const priceEl = card.querySelector('.price').cloneNode(true);
    priceEl.querySelectorAll('s').forEach((old) => old.remove());
    const item = {
      id: card.dataset.id,
      name: card.querySelector('.product-name').textContent.trim(),
      price: parseFloat(priceEl.textContent.replace('$', '')),
      img: card.querySelector('img') ? card.querySelector('img').getAttribute('src') : '',
      qty: 1,
    };
    const existing = cart.find((i) => i.id === item.id);
    if (existing) existing.qty += 1; else cart.push(item);
    saveCart();

    document.querySelectorAll('.cart-count').forEach((el) => {
      el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    });
    document.getElementById('toastName').textContent = item.name;
    showToast(document.getElementById('addToast'));
  }

  // Add to cart buttons
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-add]');
    if (!button) return;
    addToCart(button.closest('.product'));
    const label = button.textContent;
    button.textContent = 'Added';
    setTimeout(() => { button.textContent = label; }, 1200);
  });

  // View cart button in the added-to-cart message
  const toastEl = document.getElementById('addToast');
  const viewCart = toastEl && toastEl.querySelector('.link-button');
  if (viewCart) viewCart.addEventListener('click', () => {
    if (window.bootstrap) bootstrap.Toast.getOrCreateInstance(toastEl).hide();
  });

  // Quantity and remove buttons
  cartList.addEventListener('click', (e) => {
    const row = e.target.closest('.cart-item');
    if (!row) return;
    const item = cart.find((i) => i.id === row.dataset.id);
    const change = e.target.closest('[data-qty]');
    if (change) item.qty += Number(change.dataset.qty);
    if (e.target.closest('[data-remove]') || item.qty < 1) cart = cart.filter((i) => i !== item);
    saveCart();
  });

  /* ===== Pop-ups ===== */

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    const count = cart.reduce((n, item) => n + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    document.getElementById('orderSummary').textContent =
      `${count} item${count === 1 ? '' : 's'} · ${money(total)}`;
    if (window.bootstrap) bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('cartPanel')).hide();
    showModal(document.getElementById('orderModal'));
    cart = [];
    saveCart();
  });

  // Newsletter form
  const newsletter = document.getElementById('newsletterForm');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!newsletter.checkValidity()) { newsletter.reportValidity(); return; }
      showModal(document.getElementById('newsletterModal'));
      newsletter.reset();
    });
  }

  /* ===== Finish filter ===== */

  const shop = document.getElementById('shop');
  if (shop) {
    const status = document.getElementById('filterStatus');

    // Apply filter
    function applyFilter(finish) {
      let shown = 0;
      shop.querySelectorAll('.product').forEach((card) => {
        const match = finish === 'all' || card.dataset.finish === finish;
        card.closest('.col').classList.toggle('d-none', !match);
        if (match) shown += 1;
      });
      shop.querySelectorAll('.category-block').forEach((block) => {
        const anyShown = block.querySelector('.col:not(.d-none)');
        block.classList.toggle('d-none', !anyShown);
      });
      status.innerHTML = finish === 'all' ? '' :
        `Showing ${shown} ${esc(finish)} products, one from each category. <button type="button" class="link-button" data-filter="all">Show all 25</button>`;
    }

    // Filter buttons
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-filter]');
      if (!trigger) return;
      e.preventDefault();
      applyFilter(trigger.dataset.filter);
      if (trigger.classList.contains('strip')) scrollToElement(shop);
    });
  }

  /* ===== Menu and links ===== */

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    const menu = document.getElementById('mainNav');
    const menuOpen = menu && menu.classList.contains('show') && window.bootstrap;

    if (href.startsWith('#') && href.length > 1) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        // Scroll after the mobile menu has closed, so the page does not shift afterwards
        if (menuOpen) menu.addEventListener('hidden.bs.collapse', () => scrollToElement(target), { once: true });
        else scrollToElement(target);
      }
    }
    else if (link.dataset.section) {
      try { sessionStorage.setItem('bluewire-section', link.dataset.section); } catch { }
    }

    if (menuOpen) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });

  // Scroll to saved section
  try {
    const wanted = sessionStorage.getItem('bluewire-section');
    if (wanted) {
      sessionStorage.removeItem('bluewire-section');
      const target = document.getElementById(wanted);
      if (target) setTimeout(() => scrollToElement(target), 100);
    }
  } catch { }

  /* ===== Count-up numbers ===== */

  const counters = document.querySelectorAll('.count');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    // Count-up animation
    const countUp = (el) => {
      const to = parseFloat(el.dataset.to);
      const decimals = Number(el.dataset.decimals || 0);
      const start = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (to * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    // Start when visible
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { countUp(entry.target); watcher.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = (0).toFixed(Number(el.dataset.decimals || 0)); watcher.observe(el); });
  }

  /* ===== MacBook hero ===== */

  const macTrack = document.getElementById('macTrack');
  if (macTrack && !reduceMotion) {
    const stage = macTrack.querySelector('.mac-stage');
    const screen = macTrack.querySelector('.screen');
    const nav = document.querySelector('.site-nav');
    // Small screen check
    const smallScreen = window.matchMedia('(max-width: 767.98px), (max-height: 519.98px)');
    const isOn = () => macTrack.classList.contains('is-animated');

    // Position helper
    const offsetWithin = (el, ancestor) => {
      let x = 0, y = 0;
      for (let n = el; n && n !== ancestor; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return { x, y };
    };

    // Measure end size
    const measure = () => {
      document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
      const sw = screen.offsetWidth, sh = screen.offsetHeight;
      const w = stage.clientWidth, h = stage.clientHeight;
      const pos = offsetWithin(screen, stage);
      const scale = w / sw;
      macTrack.style.setProperty('--emerge-scale', scale.toFixed(3));
      macTrack.style.setProperty('--emerge-extra', (h / scale - sh).toFixed(1) + 'px');
      macTrack.style.setProperty('--emerge-dx', (w / 2 - (pos.x + sw / 2)).toFixed(1) + 'px');
      macTrack.style.setProperty('--emerge-dy', (-pos.y).toFixed(1) + 'px');
    };

    // Scroll progress
    let waiting = false;
    const update = () => {
      waiting = false;
      if (!isOn()) return;
      const distance = macTrack.offsetHeight - stage.offsetHeight;
      const p = Math.min(1, Math.max(0, (nav.offsetHeight - macTrack.getBoundingClientRect().top) / distance));
      macTrack.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } };

    // Turn effect on or off
    const setup = () => {
      macTrack.classList.toggle('is-animated', !smallScreen.matches);
      if (isOn()) { measure(); update(); }
    };

    setup();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setup);
    window.addEventListener('load', setup);
  }

  // First draw
  renderCart();
});
