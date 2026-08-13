(function () {
  'use strict';

  var STORAGE_KEY = 'cafeLisboa_cart';
  var SERVICE_FEE = 0.10;

  var fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DAY_KEYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  var DAY_LABELS = { seg: 'Seg', ter: 'Ter', qua: 'Qua', qui: 'Qui', sex: 'Sex', sab: 'Sáb', dom: 'Dom' };

  var itemById = new Map();
  CATEGORIES.forEach(function (cat) {
    cat.items.forEach(function (item) { itemById.set(item.id, item); });
  });

  var cart = loadCart();

  var els = {};
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    els.app = q('.app');
    els.appBar = q('.app-bar');
    els.menuRoot = q('#menuRoot');
    els.chips = q('#chips');
    els.emptyMsg = q('#emptyMsg');
    els.search = q('#search');
    els.bagBtn = q('#bagBtn');
    els.bagCount = q('#bagCount');
    els.statusBadge = q('#statusBadge');
    els.footerHours = q('#footerHours');
    els.overlay = q('#overlay');
    els.cart = q('#cart');
    els.cartClose = q('#cartClose');
    els.cartBody = q('#cartBody');
    els.cartFoot = q('#cartFoot');
    els.subTotal = q('#subTotal');
    els.taxTotal = q('#taxTotal');
    els.grandTotal = q('#grandTotal');
    els.checkoutBtn = q('#checkoutBtn');
    els.clientName = q('#clientName');
    els.clientObs = q('#clientObs');
    els.cartClear = q('#cartClear');
    els.floatBar = q('#floatBar');
    els.floatCount = q('#floatCount');
    els.floatTotal = q('#floatTotal');
    els.lightbox = q('#lightbox');
    els.lbImg = q('#lbImg');
    els.toast = q('#toast');

    buildChips();
    buildMenu();
    setupReveal();
    setupSpy();
    bind();
    updateStatus();
    renderFooter();
    renderCart();
    updateBagUI();
  }

  /* ---------------- Chips ---------------- */

  function buildChips() {
    var SHORT = { cafes: 'Cafés', gelados: 'Gelados', pastelaria: 'Pastelaria', brunch: 'Brunch', doces: 'Doces', bebidas: 'Bebidas' };
    CATEGORIES.forEach(function (cat, i) {
      var link = document.createElement('a');
      link.className = 'chip' + (i === 0 ? ' active' : '');
      link.href = '#cat-' + cat.id;
      link.dataset.target = cat.id;
      link.textContent = SHORT[cat.id] || cat.nome;
      link.setAttribute('aria-label', 'Categoria ' + cat.nome);
      els.chips.appendChild(link);
    });
  }

  /* ---------------- Menu ---------------- */

  function buildMenu() {
    CATEGORIES.forEach(function (cat) {
      var section = document.createElement('section');
      section.className = 'category';
      section.id = 'cat-' + cat.id;
      section.dataset.id = cat.id;

      var head = document.createElement('div');
      head.className = 'cat-head';

      var title = document.createElement('div');
      title.className = 'cat-title';
      var h2 = document.createElement('h2');
      h2.textContent = cat.nome;
      var sub = document.createElement('p');
      sub.textContent = cat.sub;
      title.appendChild(h2);
      title.appendChild(sub);

      var count = document.createElement('span');
      count.className = 'cat-count';
      count.textContent = cat.items.length + ' itens';

      head.appendChild(title);
      head.appendChild(count);
      section.appendChild(head);

      if (cat.destaque) {
        section.appendChild(buildBanner());
      }

      var list = document.createElement('div');
      list.className = 'item-list';

      cat.items.forEach(function (item) {
        list.appendChild(buildItem(item, cat));
      });

      section.appendChild(list);
      els.menuRoot.appendChild(section);
    });
  }

  function buildBanner() {
    var banner = document.createElement('div');
    banner.className = 'banner';
    banner.innerHTML =
      '<img class="banner-bg" src="images/banner-nata.jpg" alt="" loading="lazy">' +
      '<span class="banner-tag">O mais pedido</span>' +
      '<h3 class="banner-title">Pastel de Nata</h3>' +
      '<p class="banner-text">Quentinho, do forno para você.</p>' +
      '<button type="button" class="btn-add" data-banner-add="pastel-de-nata">Adicionar</button>';
    return banner;
  }

  function buildItem(item, cat) {
    var article = document.createElement('article');
    article.className = 'item';
    article.dataset.id = item.id;

    var src = item.img || cat.img;

    var thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'thumb';
    thumb.setAttribute('aria-label', 'Ampliar foto de ' + item.nome);
    thumb.innerHTML = '<img src="' + src + '" alt="" loading="lazy">';

    var info = document.createElement('div');
    info.className = 'item-info';

    var top = document.createElement('div');
    top.className = 'item-top';
    var name = document.createElement('h3');
    name.className = 'item-name';
    name.textContent = item.nome;
    top.appendChild(name);

    var desc = document.createElement('p');
    desc.className = 'item-desc';
    desc.textContent = item.desc;

    info.appendChild(top);
    info.appendChild(desc);

    if (item.tags.length) {
      var tags = document.createElement('div');
      tags.className = 'item-tags';
      item.tags.forEach(function (t) {
        var pill = document.createElement('span');
        pill.className = 'tag ' + tagClass(t);
        pill.textContent = t;
        tags.appendChild(pill);
      });
      info.appendChild(tags);
    }

    var bottom = document.createElement('div');
    bottom.className = 'item-bottom';
    var price = document.createElement('span');
    price.className = 'item-price';
    price.textContent = fmt.format(item.preco);
    var add = document.createElement('button');
    add.type = 'button';
    add.className = 'add-btn';
    add.setAttribute('aria-label', 'Adicionar ' + item.nome);
    add.dataset.add = item.id;
    add.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg>';
    bottom.appendChild(price);
    bottom.appendChild(add);

    info.appendChild(bottom);
    article.appendChild(thumb);
    article.appendChild(info);
    return article;
  }

  function tagClass(tag) {
    if (tag === 'Mais vendido') return 'tag-hot';
    if (tag === 'Destaque') return 'tag-feature';
    if (tag === 'Sem glúten' || tag === 'Vegano' || tag === 'Vegetariano') return 'tag-good';
    if (tag === 'Compartilhar') return 'tag-share';
    return '';
  }

  /* ---------------- Reveal on scroll ---------------- */

  function setupReveal() {
    var sections = qa('.category', els.menuRoot);
    if (!('IntersectionObserver' in window) || reduceMotion) {
      sections.forEach(function (s) { s.classList.add('in-view'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    sections.forEach(function (s) { obs.observe(s); });
  }

  /* ---------------- Events ---------------- */

  function bind() {
    els.search.addEventListener('input', function () {
      applyFilter(els.search.value.trim().toLowerCase());
    });

    els.chips.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      if (els.search.value) {
        els.search.value = '';
        applyFilter('');
      }
      setActiveChip(chip.dataset.target);
      chip.scrollIntoView({ block: 'nearest', inline: 'center' });
    });

    els.menuRoot.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add]');
      if (addBtn) { addItem(addBtn.dataset.add); return; }
      var bannerBtn = e.target.closest('[data-banner-add]');
      if (bannerBtn) { addItem(bannerBtn.dataset.bannerAdd); return; }
      var thumb = e.target.closest('.thumb');
      if (thumb) {
        var img = thumb.querySelector('img');
        openLightbox(img ? img.src : '');
      }
    });

    els.bagBtn.addEventListener('click', openCart);
    els.floatBar.addEventListener('click', openCart);
    els.cartClose.addEventListener('click', closeCart);
    els.overlay.addEventListener('click', closeCart);

    els.checkoutBtn.addEventListener('click', function () {
      if (Object.keys(cart).length === 0) return;
      window.open(checkoutUrl(), '_blank', 'noopener');
    });

    els.cartClear.addEventListener('click', function () {
      cart = {};
      saveCart();
      renderCart();
      updateBagUI();
      els.checkoutBtn.disabled = true;
    });

    els.cartBody.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-inc]');
      if (btn) { incItem(btn.dataset.inc); return; }
      btn = e.target.closest('[data-dec]');
      if (btn) decItem(btn.dataset.dec);
    });

    els.lbClose = q('#lbClose');
    els.lbClose.addEventListener('click', closeLightbox);
    els.lightbox.addEventListener('click', function (e) {
      if (e.target === els.lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (els.cart.classList.contains('open')) { closeCart(); return; }
      if (!els.lightbox.hidden) closeLightbox();
    });

    window.addEventListener('scroll', function () {
      els.appBar.classList.toggle('stuck', window.scrollY > 8);
      updateSpy();
    }, { passive: true });
  }

  /* ---------------- Search ---------------- */

  function applyFilter(query) {
    var anyVisible = false;
    var filtering = query.length > 0;
    document.body.classList.toggle('filtering', filtering);

    qa('.category').forEach(function (section) {
      var sectionVisible = false;

      qa('.item', section).forEach(function (item) {
        var data = itemById.get(item.dataset.id);
        var match = !query ||
          data.nome.toLowerCase().indexOf(query) !== -1 ||
          data.desc.toLowerCase().indexOf(query) !== -1 ||
          data.tags.some(function (t) { return t.toLowerCase().indexOf(query) !== -1; });
        item.hidden = !match;
        if (match) sectionVisible = true;
      });

      section.hidden = !sectionVisible;
      if (sectionVisible) anyVisible = true;
    });

    els.emptyMsg.hidden = anyVisible;
  }

  /* ---------------- Scroll spy ---------------- */

  function setupSpy() {
    updateSpy();
  }

  function updateSpy() {
    var probeY = window.scrollY + 150;
    var current = CATEGORIES[0].id;
    qa('.category', els.menuRoot).forEach(function (s) {
      if (s.getBoundingClientRect().top + window.scrollY <= probeY) current = s.dataset.id;
    });
    setActiveChip(current);
  }

  function setActiveChip(id) {
    qa('.chip', els.chips).forEach(function (chip) {
      chip.classList.toggle('active', chip.dataset.target === id);
    });
  }

  /* ---------------- Cart ---------------- */

  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
  }

  function addItem(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    renderCart();
    updateBagUI();
    pingBtn('[data-add="' + id + '"]');
    showToast('Adicionado: ' + itemById.get(id).nome);
  }

  function pingBtn(sel) {
    var btn = q(sel);
    if (!btn) return;
    btn.classList.remove('ping');
    void btn.offsetWidth;
    btn.classList.add('ping');
  }

  function incItem(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    renderCart();
    updateBagUI();
  }

  function decItem(id) {
    if (!cart[id]) return;
    cart[id] -= 1;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
    updateBagUI();
  }

  function countItems() {
    return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
  }

  function subtotal() {
    return Object.keys(cart).reduce(function (sum, id) {
      return sum + cart[id] * itemById.get(id).preco;
    }, 0);
  }

  function total() {
    return subtotal() * (1 + SERVICE_FEE);
  }

  function renderCart() {
    var items = Object.keys(cart);
    var isEmpty = items.length === 0;

    if (isEmpty) {
      els.cartBody.innerHTML =
        '<div class="cart-empty">' +
          '<svg class="icon" aria-hidden="true"><use href="#i-sacola"/></svg>' +
          '<p>Seu carrinho está vazio.</p>' +
          '<p>Adicione um pastel de nata e comece o pedido.</p>' +
        '</div>';
      els.cartFoot.hidden = true;
      return;
    }

    els.cartFoot.hidden = false;

    var html = items.map(function (id) {
      var it = itemById.get(id);
      var qty = cart[id];
      return '' +
        '<div class="cart-item">' +
          '<div class="ci-info">' +
            '<span class="ci-name">' + escapeHtml(it.nome) + '</span>' +
            '<div class="ci-qty">' +
              '<button type="button" class="qty-btn" data-dec="' + id + '" aria-label="Diminuir ' + escapeHtml(it.nome) + '"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button>' +
              '<span class="qty-num" aria-live="polite">' + qty + '</span>' +
              '<button type="button" class="qty-btn" data-inc="' + id + '" aria-label="Aumentar ' + escapeHtml(it.nome) + '"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>' +
            '</div>' +
          '</div>' +
          '<span class="ci-sub">' + fmt.format(it.preco * qty) + '</span>' +
        '</div>';
    }).join('');

    els.cartBody.innerHTML = html;

    var sub = subtotal();
    var fee = sub * SERVICE_FEE;
    els.subTotal.textContent = fmt.format(sub);
    els.taxTotal.textContent = fmt.format(fee);
    els.grandTotal.textContent = fmt.format(total());
    els.checkoutBtn.disabled = false;
  }

  function checkoutUrl() {
    var name = els.clientName.value.trim();
    var obs = els.clientObs.value.trim();

    var lines = Object.keys(cart).map(function (id) {
      var it = itemById.get(id);
      return '- ' + cart[id] + 'x ' + it.nome + ' (' + fmt.format(it.preco * cart[id]) + ')';
    });

    var msg = ['Olá! Quero pedir no Café de Lisboa:'];
    if (name) msg.push('Nome: ' + name);
    msg.push('', lines.join('\n'));
    if (obs) msg.push('', 'Obs: ' + obs);
    msg.push('', 'Subtotal: ' + fmt.format(subtotal()));
    msg.push('Total (com taxa de 10%): ' + fmt.format(total()));

    return 'https://wa.me/' + RESTAURANT.whatsapp + '?text=' + encodeURIComponent(msg.join('\n'));
  }

  /* ---------------- Bag UI ---------------- */

  function updateBagUI() {
    var n = countItems();
    els.bagCount.textContent = n;
    els.bagBtn.setAttribute('aria-label', n === 0 ? 'Abrir sacola' : 'Abrir sacola — ' + n + ' ' + (n === 1 ? 'item' : 'itens'));
    els.floatBar.hidden = n === 0;
    els.floatCount.textContent = n + (n === 1 ? ' item' : ' itens');
    els.floatTotal.textContent = fmt.format(total());
  }

  /* ---------------- Cart open/close ---------------- */

  function openCart() {
    els.overlay.classList.add('show');
    els.cart.classList.add('open');
    document.body.classList.add('no-scroll');
    els.cartClose.focus();
  }

  function closeCart() {
    els.overlay.classList.remove('show');
    els.cart.classList.remove('open');
    document.body.classList.remove('no-scroll');
    els.bagBtn.focus();
  }

  /* ---------------- Lightbox ---------------- */

  function openLightbox(src) {
    if (!src) return;
    els.lbImg.src = src;
    els.lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    els.lbClose.focus();
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    els.lbImg.removeAttribute('src');
    document.body.classList.remove('no-scroll');
  }

  /* ---------------- Status / hours ---------------- */

  function formatHour(t) {
    return t.replace(':00', 'h');
  }

  function toMin(t) {
    var parts = t.split(':').map(Number);
    return parts[0] * 60 + parts[1];
  }

  function statusInfo() {
    var now = new Date();
    var key = DAY_KEYS[now.getDay()];
    var pair = RESTAURANT.hours[key];
    var cur = now.getHours() * 60 + now.getMinutes();
    var open = toMin(pair[0]);
    var close = toMin(pair[1]);
    if (cur >= open && cur < close) {
      return { open: true, text: 'Aberto agora · fecha às ' + formatHour(pair[1]) };
    }
    return { open: false, text: 'Fechado · abre às ' + formatHour(pair[0]) };
  }

  function updateStatus() {
    var s = statusInfo();
    els.statusBadge.textContent = s.text;
    els.statusBadge.classList.toggle('status-ok', s.open);
    els.statusBadge.classList.toggle('status-closed', !s.open);
  }

  function renderFooter() {
    var h = RESTAURANT.hours;
    var weekdays = ['seg', 'ter', 'qua', 'qui', 'sex'].map(function (k) {
      return formatHour(h[k][0]) + '–' + formatHour(h[k][1]);
    });
    var text =
      DAY_LABELS.seg + '–' + DAY_LABELS.sex + ' ' + weekdays[0] +
      ' · ' + DAY_LABELS.sab + ' ' + formatHour(h.sab[0]) + '–' + formatHour(h.sab[1]) +
      ' · ' + DAY_LABELS.dom + ' ' + formatHour(h.dom[0]) + '–' + formatHour(h.dom[1]);
    els.footerHours.textContent = text;
  }

  /* ---------------- Toast ---------------- */

  var toastTimer = null;

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('show');
    }, 2200);
  }

  /* ---------------- Utils ---------------- */

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
})();
