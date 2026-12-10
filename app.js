// ==================== DATA AWAL HOMEBAKED SOPPENG ====================
const STORAGE_KEY = 'homebaked_soppeng_v2';

const DEFAULT_SETTINGS = {
  storeName: 'Homebaked Soppeng',
  address: 'Jl. Wijaya, Kab. Soppeng',
  wa: '0821-9086-3663',
  ig: '@homebaked_soppeng',
  hours: '08:00 – 22:00 WITA',
  driveFolderId: '14edd14u4mIlOKKuZvgYKseQX_aS9GJ4o',
  gasUrl: '',
  autoSync: true,
};

const DEFAULT_MENU = [
  // COFFEE (Harga tercantum di Menu Homebaked.jpg & Menu Homebaked2.pdf)
  { id: 'cof-1', name: 'Coffeemilk Homebaked', category: 'Coffee', available: true, variants: [{ label: 'Cup', price: 18000 }, { label: '1 Liter', price: 100000 }] },
  { id: 'cof-2', name: 'Hazelnut Coffee', category: 'Coffee', available: true, variants: [{ label: 'Cup', price: 23000 }, { label: '1 Liter', price: 100000 }] },
  { id: 'cof-3', name: 'Vanilla Latte', category: 'Coffee', available: true, variants: [{ label: 'Cup', price: 23000 }, { label: '1 Liter', price: 100000 }] },
  { id: 'cof-4', name: 'Pandan Latte', category: 'Coffee', available: true, variants: [{ label: 'Cup', price: 20000 }, { label: '1 Liter', price: 100000 }] },
  { id: 'cof-5', name: 'Caramel Macciato', category: 'Coffee', available: true, variants: [{ label: 'Cup', price: 23000 }, { label: '1 Liter', price: 100000 }] },
  { id: 'cof-6', name: 'Iced Coffee Aren', category: 'Coffee', available: true, variants: [{ label: 'Cup', price: 20000 }, { label: '1 Liter', price: 100000 }] },

  // NON-COFFEE
  { id: 'nc-1', name: 'Doublechoco', category: 'Non-Coffee', available: true, variants: [{ label: 'Cup', price: 20000 }, { label: '1 Liter', price: 100000 }] },
  { id: 'nc-2', name: 'Triplechoco', category: 'Non-Coffee', available: true, variants: [{ label: 'Cup', price: 23000 }] },
  { id: 'nc-3', name: 'Milkystrawberry', category: 'Non-Coffee', available: true, variants: [{ label: 'Cup', price: 20000 }, { label: '1 Liter', price: 100000 }] },
  { id: 'nc-4', name: 'Milkyvanilla', category: 'Non-Coffee', available: true, variants: [{ label: 'Cup', price: 20000 }, { label: '1 Liter', price: 100000 }] },

  // TEA & KURMA
  { id: 'tea-1', name: 'Thaitea', category: 'Tea & Kurma', available: true, variants: [{ label: 'Cup', price: 18000 }, { label: '1 Liter', price: 95000 }] },
  { id: 'tea-2', name: 'Greentea', category: 'Tea & Kurma', available: true, variants: [{ label: 'Cup', price: 18000 }, { label: '1 Liter', price: 95000 }] },
  { id: 'tea-3', name: 'Datesmilk (Kurma)', category: 'Tea & Kurma', available: true, variants: [{ label: '250ml', price: 25000 }, { label: '1 Liter', price: 110000 }] },

  // CAKE (*by order)
  { id: 'cake-1', name: 'Brownies', category: 'Cake', available: true, variants: [{ label: 'Cup', price: 15000 }, { label: 'Medium', price: 65000 }, { label: 'Large', price: 110000 }] },
  { id: 'cake-2', name: 'Banana Cake Ovomaltine', category: 'Cake', available: true, variants: [{ label: 'Loyang', price: 0 }] },
  { id: 'cake-3', name: 'BCCC Original (Banana Cream Cheese Gluten Free)', category: 'Cake', available: true, variants: [{ label: 'Medium', price: 95000 }, { label: 'Large', price: 180000 }] },
  { id: 'cake-4', name: 'Banana Cake Oatmeal', category: 'Cake', available: true, variants: [{ label: 'Loyang', price: 0 }] },

  // DESSERT
  { id: 'des-klap', name: 'Klappertaart Melted', category: 'Dessert', available: true, variants: [{ label: 'Cup', price: 15000 }, { label: 'Medium', price: 45000 }, { label: 'Large', price: 150000 }] },
  { id: 'des-1', name: 'Callebaut Melted Cake', category: 'Dessert', available: true, variants: [{ label: 'Box', price: 0 }] },
  { id: 'des-2', name: 'Belgian Choco', category: 'Dessert', available: true, variants: [{ label: 'Box', price: 0 }] },
  { id: 'des-3', name: 'Japanese Chocolate Cake', category: 'Dessert', available: true, variants: [{ label: 'Whole', price: 0 }] },
  { id: 'des-4', name: 'Japanese Cheese Cake', category: 'Dessert', available: true, variants: [{ label: 'Whole', price: 0 }] },

  // PREMIUM COOKIES — Harga belum ada (0), diisi di Pengaturan
  { id: 'ck-1', name: 'Brownies Bites Cookies', category: 'Cookies', available: true, variants: [{ label: 'Toples', price: 0 }] },
  { id: 'ck-2', name: 'Cheeseroll Cookies', category: 'Cookies', available: true, variants: [{ label: 'Toples', price: 0 }] },
  { id: 'ck-3', name: 'Cranberry Cookies', category: 'Cookies', available: true, variants: [{ label: 'Toples', price: 0 }] },
  { id: 'ck-4', name: 'Darkchoco Cookies', category: 'Cookies', available: true, variants: [{ label: 'Toples', price: 0 }] },
  { id: 'ck-5', name: 'Kastengel', category: 'Cookies', available: true, variants: [{ label: 'Toples', price: 0 }] },
  { id: 'ck-6', name: 'Peanut Butter Cookies', category: 'Cookies', available: true, variants: [{ label: 'Toples', price: 0 }] },
  { id: 'ck-7', name: 'Nastar Premium', category: 'Cookies', available: true, variants: [{ label: 'Toples', price: 0 }] },

  // BUNDLING — Harga belum ada (0), diisi di Pengaturan
  { id: 'bnd-1', name: 'Bundling Sehat & Hemat', category: 'Bundling', available: true, variants: [{ label: 'Ginger Shot + Banana GF', price: 0 }] },
];

const DEFAULT_STOCK = [
  { id: 'stk-1', name: 'Biji Kopi Espresso Blend', qty: 4, unit: 'kg', min: 2 },
  { id: 'stk-2', name: 'Susu UHT Full Cream', qty: 18, unit: 'liter', min: 8 },
  { id: 'stk-3', name: 'Cokelat Callebaut / Belgian', qty: 3, unit: 'kg', min: 2 },
  { id: 'stk-4', name: 'Butter & Cream Cheese', qty: 5, unit: 'kg', min: 3 },
  { id: 'stk-5', name: 'Cup Minuman + Tutup + Sedotan', qty: 85, unit: 'pcs', min: 40 },
  { id: 'stk-6', name: 'Botol 1 Liter + Stiker', qty: 12, unit: 'pcs', min: 10 },
  { id: 'stk-7', name: 'Toples Cookies + Stiker Label', qty: 20, unit: 'pcs', min: 10 },
];

const MENU_REVISION = 3;

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed.settings) parsed.settings = { ...DEFAULT_SETTINGS };
      if ((parsed.menuRevision || 0) < MENU_REVISION && Array.isArray(parsed.menu)) {
        const updates = {
          'cake-1': DEFAULT_MENU.find((m) => m.id === 'cake-1'),
          'cake-3': DEFAULT_MENU.find((m) => m.id === 'cake-3'),
          'des-klap': DEFAULT_MENU.find((m) => m.id === 'des-klap'),
        };
        Object.entries(updates).forEach(([id, defItem]) => {
          if (!defItem) return;
          const idx = parsed.menu.findIndex((m) => m.id === id);
          if (idx >= 0) parsed.menu[idx] = JSON.parse(JSON.stringify(defItem));
          else parsed.menu.push(JSON.parse(JSON.stringify(defItem)));
        });
        parsed.menuRevision = MENU_REVISION;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
      return parsed;
    } catch (e) {
      console.error('Gagal membaca state:', e);
    }
  }
  return {
    menuRevision: MENU_REVISION,
    settings: { ...DEFAULT_SETTINGS },
    menu: DEFAULT_MENU,
    stock: DEFAULT_STOCK,
    transactions: [],
    preOrders: [],
    orderCounter: 1,
  };
}

let state = loadState();
let cart = [];
let activeCategory = 'Semua';
let orderType = 'Takeaway';
let paymentMethod = 'Tunai';

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ==================== HELPERS ====================
const rp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const todayISO = () => new Date().toISOString().slice(0, 10);

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function updateClock() {
  const now = new Date();
  document.getElementById('live-clock').textContent =
    now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }) + ' WITA';
}
setInterval(updateClock, 1000);
updateClock();

function applyStoreSettingsToUI() {
  const s = state.settings || DEFAULT_SETTINGS;
  document.getElementById('sidebar-store-name').textContent = s.storeName;
  document.getElementById('sidebar-store-addr').textContent = s.address;
  document.getElementById('sidebar-store-hours').textContent = s.hours;
  document.getElementById('sidebar-store-wa').textContent = 'WA: ' + s.wa;
  document.getElementById('sidebar-store-ig').textContent = 'IG: ' + s.ig;
}

function updateUnpricedIndicators() {
  let count = 0;
  state.menu.forEach((m) => {
    m.variants.forEach((v) => {
      if (!v.price || v.price <= 0) count++;
    });
  });

  const badge = document.getElementById('nav-price-badge');
  badge.textContent = count;
  badge.hidden = count === 0;

  const banner = document.getElementById('unpriced-banner');
  document.getElementById('unpriced-count').textContent = count;
  banner.hidden = count === 0;
}

// ==================== NAVIGATION ====================
function switchTab(tabName) {
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  const targetBtn = document.querySelector(`.nav-btn[data-tab="${tabName}"]`);
  if (targetBtn) targetBtn.classList.add('active');
  document.getElementById('tab-' + tabName).classList.add('active');

  if (tabName === 'keuangan') renderFinance();
  if (tabName === 'toko') renderStore();
  if (tabName === 'asisten') renderAssistantInsights();
  if (tabName === 'pengaturan') renderSettingsTab();
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.getElementById('btn-go-settings').addEventListener('click', () => switchTab('pengaturan'));

document.querySelectorAll('#store-subtabs .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#store-subtabs .pill-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.subtab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('subtab-' + btn.dataset.subtab).classList.add('active');
  });
});

// ==================== POS / KASIR ====================
function renderPOSCategories() {
  const cats = ['Semua', ...new Set(state.menu.map((m) => m.category))];
  const wrap = document.getElementById('pos-categories');
  wrap.innerHTML = cats
    .map(
      (c) => `<button class="pill-btn ${c === activeCategory ? 'active' : ''}" data-cat="${c}">${c}</button>`
    )
    .join('');

  wrap.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderPOSCategories();
      renderPOSMenu();
    });
  });
}

function renderPOSMenu() {
  const q = document.getElementById('pos-search').value.trim().toLowerCase();
  const grid = document.getElementById('pos-menu-grid');
  const filtered = state.menu.filter((m) => {
    const matchCat = activeCategory === 'Semua' || m.category === activeCategory;
    const matchQ = !q || m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="subtitle">Menu tidak ditemukan.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (m) => `
      <div class="menu-card ${m.available ? '' : 'unavailable'}">
        <div>
          <div class="menu-card-top">
            <span class="menu-cat-tag">${m.category}</span>
            <button type="button" class="menu-edit-btn" data-edit-id="${m.id}" title="Edit nama &amp; harga menu">✏️ Edit</button>
          </div>
          <div class="menu-title">${m.name}${!m.available ? ' (Habis)' : ''}</div>
        </div>
        <div class="menu-variants">
          ${m.variants
            .map((v, idx) => {
              const hasPrice = v.price && v.price > 0;
              return `
              <button type="button" class="variant-btn ${hasPrice ? '' : 'unpriced'}" data-id="${m.id}" data-v="${idx}">
                <span>${v.label}</span>
                <strong>${hasPrice ? rp(v.price) : 'Isi Harga'}</strong>
              </button>`;
            })
            .join('')}
        </div>
      </div>
    `
    )
    .join('');

  grid.querySelectorAll('.menu-edit-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof openEditMenuModal === 'function') openEditMenuModal(btn.dataset.editId);
    });
  });

  grid.querySelectorAll('.variant-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = state.menu.find((m) => m.id === btn.dataset.id);
      const variant = item.variants[Number(btn.dataset.v)];
      if (!variant.price || variant.price <= 0) {
        showToast(`Harga "${item.name}" belum diisi. Silakan isi di Pengaturan.`);
        switchTab('pengaturan');
        return;
      }
      addToCart(item, variant);
    });
  });
}

function addToCart(item, variant) {
  const key = `${item.id}__${variant.label}`;
  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      menuId: item.id,
      name: item.name,
      variant: variant.label,
      price: variant.price,
      qty: 1,
    });
  }
  renderCart();
}

function renderCart() {
  const wrap = document.getElementById('cart-items');
  if (cart.length === 0) {
    wrap.innerHTML = `
      <div class="empty-cart">
        <p>Keranjang masih kosong</p>
        <span>Klik menu di sebelah kiri untuk menambahkan</span>
      </div>`;
  } else {
    wrap.innerHTML = cart
      .map(
        (c, idx) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${c.name} (${c.variant})</strong>
            <span>${rp(c.price)} x ${c.qty} = <b>${rp(c.price * c.qty)}</b></span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-idx="${idx}" data-delta="-1">-</button>
            <span>${c.qty}</span>
            <button type="button" class="qty-btn" data-idx="${idx}" data-delta="1">+</button>
          </div>
        </div>`
      )
      .join('');

    wrap.querySelectorAll('.qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const delta = Number(btn.dataset.delta);
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        renderCart();
      });
    });
  }
  updateTotals();
}

function updateTotals() {
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const discount = Math.max(0, Number(document.getElementById('cart-discount').value) || 0);
  const total = Math.max(0, subtotal - discount);

  document.getElementById('cart-subtotal').textContent = rp(subtotal);
  document.getElementById('cart-total').textContent = rp(total);

  const cashInput = Number(document.getElementById('cash-received').value) || 0;
  const change = paymentMethod === 'Tunai' ? Math.max(0, cashInput - total) : 0;
  document.getElementById('cart-change').textContent = rp(change);

  const btnCheckout = document.getElementById('btn-checkout');
  btnCheckout.disabled = cart.length === 0;
}

document.getElementById('pos-search').addEventListener('input', renderPOSMenu);
document.getElementById('cart-discount').addEventListener('input', updateTotals);
document.getElementById('cash-received').addEventListener('input', updateTotals);

document.getElementById('btn-clear-cart').addEventListener('click', () => {
  cart = [];
  document.getElementById('cart-discount').value = 0;
  document.getElementById('cash-received').value = '';
  renderCart();
});

document.querySelectorAll('#order-type-group .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#order-type-group .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    orderType = btn.dataset.type;
    document.getElementById('po-extra-fields').hidden = orderType !== 'Pre-Order';
  });
});

document.querySelectorAll('#payment-method-group .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#payment-method-group .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    paymentMethod = btn.dataset.method;
    document.getElementById('cash-section').hidden = paymentMethod !== 'Tunai';
    updateTotals();
  });
});

document.querySelectorAll('#quick-cash-btns button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const discount = Math.max(0, Number(document.getElementById('cart-discount').value) || 0);
    const total = Math.max(0, subtotal - discount);
    const val = btn.dataset.cash === 'exact' ? total : Number(btn.dataset.cash);
    document.getElementById('cash-received').value = val;
    updateTotals();
  });
});

// ==================== CHECKOUT & STRUK ====================
document.getElementById('btn-checkout').addEventListener('click', () => {
  if (cart.length === 0) return;

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const discount = Math.max(0, Number(document.getElementById('cart-discount').value) || 0);
  const total = Math.max(0, subtotal - discount);
  const cashReceived = paymentMethod === 'Tunai' ? Number(document.getElementById('cash-received').value) || total : total;

  if (paymentMethod === 'Tunai' && cashReceived < total) {
    showToast('Uang diterima kurang dari total bayar!');
    return;
  }

  const orderNo = `HB-${String(state.orderCounter++).padStart(4, '0')}`;
  const custName = document.getElementById('cust-name').value.trim() || 'Pelanggan Umum';
  const custWa = document.getElementById('cust-wa').value.trim();
  const poDate = document.getElementById('po-pickup-date').value || todayISO();
  const poNote = document.getElementById('po-note').value.trim();
  const nowISO = new Date().toISOString();

  const itemSummary = cart.map((c) => `${c.name} (${c.variant}) x${c.qty}`).join(', ');
  const tx = {
    id: 'tx-' + Date.now(),
    date: nowISO,
    type: 'income',
    category: 'Penjualan Menu',
    method: paymentMethod,
    amount: total,
    note: `[${orderNo} - ${orderType}] ${custName}: ${itemSummary}`,
    items: JSON.parse(JSON.stringify(cart)),
  };
  state.transactions.unshift(tx);

  if (orderType === 'Pre-Order') {
    state.preOrders.unshift({
      id: orderNo,
      createdAt: nowISO,
      pickupDate: poDate,
      customer: custName,
      wa: custWa,
      note: poNote,
      total,
      status: 'Antrean',
      items: JSON.parse(JSON.stringify(cart)),
    });
  }

  saveState();
  updatePOBadge();

  openReceiptModal({
    orderNo,
    date: nowISO,
    orderType,
    custName,
    custWa,
    items: cart,
    subtotal,
    discount,
    total,
    paymentMethod,
    cashReceived,
    change: Math.max(0, cashReceived - total),
  });

  cart = [];
  document.getElementById('cust-name').value = '';
  document.getElementById('cust-wa').value = '';
  document.getElementById('po-note').value = '';
  document.getElementById('cart-discount').value = 0;
  document.getElementById('cash-received').value = '';
  renderCart();
  showToast(`Transaksi ${orderNo} berhasil disimpan!`);
});

function openReceiptModal(data) {
  const modal = document.getElementById('receipt-modal');
  const s = state.settings || DEFAULT_SETTINGS;
  const d = new Date(data.date);
  const timeStr = d.toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' });

  document.getElementById('rec-store-name').textContent = s.storeName.toUpperCase();
  document.getElementById('rec-store-addr').textContent = s.address;
  document.getElementById('rec-store-contact').textContent = `WA: ${s.wa} | ${s.ig}`;
  document.getElementById('rec-store-hours').textContent = `Buka: ${s.hours}`;

  document.getElementById('receipt-meta').innerHTML = `
    <div class="receipt-row"><span>No. Nota</span><span>${data.orderNo}</span></div>
    <div class="receipt-row"><span>Tanggal</span><span>${timeStr}</span></div>
    <div class="receipt-row"><span>Tipe</span><span>${data.orderType}</span></div>
    <div class="receipt-row"><span>Pelanggan</span><span>${data.custName}</span></div>
  `;

  document.getElementById('receipt-items').innerHTML = data.items
    .map(
      (i) => `
      <div class="receipt-row">
        <span>${i.name} (${i.variant}) x${i.qty}</span>
        <span>${rp(i.price * i.qty)}</span>
      </div>`
    )
    .join('');

  document.getElementById('receipt-totals').innerHTML = `
    <div class="receipt-row"><span>Subtotal</span><span>${rp(data.subtotal)}</span></div>
    ${data.discount > 0 ? `<div class="receipt-row"><span>Diskon</span><span>-${rp(data.discount)}</span></div>` : ''}
    <div class="receipt-row"><strong>TOTAL</strong><strong>${rp(data.total)}</strong></div>
    <div class="receipt-row"><span>Bayar (${data.paymentMethod})</span><span>${rp(data.cashReceived)}</span></div>
    ${data.paymentMethod === 'Tunai' ? `<div class="receipt-row"><span>Kembalian</span><span>${rp(data.change)}</span></div>` : ''}
  `;

  let waPhone = (data.custWa || '').replace(/\D/g, '');
  if (waPhone.startsWith('0')) waPhone = '62' + waPhone.slice(1);
  const waLines = [
    `*STRUK ${s.storeName.toUpperCase()}*`,
    `No: ${data.orderNo} (${data.orderType})`,
    `Pelanggan: ${data.custName}`,
    `-------------------------`,
    ...data.items.map((i) => `• ${i.name} (${i.variant}) x${i.qty} = ${rp(i.price * i.qty)}`),
    `-------------------------`,
    `*Total: ${rp(data.total)}* (${data.paymentMethod})`,
    ``,
    `Terima kasih sudah order di ${s.storeName}, ${s.address}!`,
  ].join('\n');

  const waBtn = document.getElementById('btn-wa-receipt');
  waBtn.href = waPhone
    ? `https://wa.me/${waPhone}?text=${encodeURIComponent(waLines)}`
    : `https://wa.me/?text=${encodeURIComponent(waLines)}`;

  modal.hidden = false;
}

document.getElementById('btn-close-receipt').addEventListener('click', () => {
  document.getElementById('receipt-modal').hidden = true;
});

document.getElementById('btn-print-receipt').addEventListener('click', () => {
  window.print();
});

// ==================== KEUANGAN ====================
function renderFinance() {
  const today = todayISO();
  const thisMonth = today.slice(0, 7);

  let todayRev = 0, todayTx = 0, todayExp = 0;
  let monthRev = 0, monthExp = 0;
  let cashBal = 0, digitalBal = 0;

  state.transactions.forEach((t) => {
    const d = t.date.slice(0, 10);
    const m = t.date.slice(0, 7);
    const amt = Number(t.amount);

    if (t.type === 'income') {
      if (d === today) { todayRev += amt; todayTx++; }
      if (m === thisMonth) monthRev += amt;
      if (t.method === 'Tunai') cashBal += amt;
      else digitalBal += amt;
    } else {
      if (d === today) todayExp += amt;
      if (m === thisMonth) monthExp += amt;
      if (t.method === 'Tunai') cashBal -= amt;
      else digitalBal -= amt;
    }
  });

  const monthProfit = monthRev - monthExp;
  const margin = monthRev > 0 ? Math.round((monthProfit / monthRev) * 100) : 0;

  document.getElementById('kpi-today-rev').textContent = rp(todayRev);
  document.getElementById('kpi-today-tx').textContent = `${todayTx} transaksi`;
  document.getElementById('kpi-today-exp').textContent = rp(todayExp);
  document.getElementById('kpi-month-profit').textContent = rp(monthProfit);
  document.getElementById('kpi-month-margin').textContent = `Margin: ${margin}%`;
  document.getElementById('kpi-total-balance').textContent = rp(cashBal + digitalBal);
  document.getElementById('kpi-balance-split').textContent = `Tunai: ${rp(cashBal)} | QRIS/Bank: ${rp(digitalBal)}`;

  renderCashflowChart();
  renderLedger();
}

function renderCashflowChart() {
  const container = document.getElementById('cashflow-chart');
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('id-ID', { weekday: 'short' });
    let inc = 0, exp = 0;
    state.transactions.forEach((t) => {
      if (t.date.slice(0, 10) === iso) {
        if (t.type === 'income') inc += t.amount;
        else exp += t.amount;
      }
    });
    days.push({ label, inc, exp });
  }

  const maxVal = Math.max(100000, ...days.map((d) => Math.max(d.inc, d.exp)));
  container.innerHTML = days
    .map(
      (d) => `
      <div class="chart-col" title="${d.label}: Masuk ${rp(d.inc)} | Keluar ${rp(d.exp)}">
        <div class="chart-bars">
          <div class="bar income" style="height: ${Math.round((d.inc / maxVal) * 150)}px"></div>
          <div class="bar expense" style="height: ${Math.round((d.exp / maxVal) * 150)}px"></div>
        </div>
        <span class="chart-label">${d.label}</span>
      </div>`
    )
    .join('');
}

function renderLedger() {
  const typeFilter = document.getElementById('ledger-filter-type').value;
  const dateFilter = document.getElementById('ledger-filter-date').value;
  const tbody = document.getElementById('ledger-tbody');

  const rows = state.transactions.filter((t) => {
    const matchType = typeFilter === 'all' || t.type === typeFilter;
    const matchDate = !dateFilter || t.date.slice(0, 10) === dateFilter;
    return matchType && matchDate;
  });

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center subtitle">Belum ada catatan transaksi.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map(
      (t) => `
      <tr>
        <td>${new Date(t.date).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}</td>
        <td>${t.note}</td>
        <td>${t.category}</td>
        <td>${t.method}</td>
        <td class="text-right ${t.type === 'income' ? 'text-success' : 'text-danger'}">
          <strong>${t.type === 'income' ? '+' : '-'} ${rp(t.amount)}</strong>
        </td>
        <td class="text-center">
          <button class="btn-text-danger" onclick="deleteTx('${t.id}')">Hapus</button>
        </td>
      </tr>`
    )
    .join('');
}

window.deleteTx = function (id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState();
  renderFinance();
  showToast('Catatan transaksi dihapus');
};

document.getElementById('finance-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const type = document.getElementById('fin-type').value;
  const method = document.getElementById('fin-method').value;
  const category = document.getElementById('fin-category').value;
  const amount = Number(document.getElementById('fin-amount').value);
  const note = document.getElementById('fin-note').value.trim();

  state.transactions.unshift({
    id: 'tx-' + Date.now(),
    date: new Date().toISOString(),
    type,
    method,
    category,
    amount,
    note,
  });
  saveState();
  e.target.reset();
  renderFinance();
  showToast('Transaksi keuangan tersimpan!');
});

document.getElementById('ledger-filter-type').addEventListener('change', renderLedger);
document.getElementById('ledger-filter-date').addEventListener('change', renderLedger);
document.getElementById('btn-reset-ledger-filter').addEventListener('click', () => {
  document.getElementById('ledger-filter-type').value = 'all';
  document.getElementById('ledger-filter-date').value = '';
  renderLedger();
});

document.getElementById('btn-export-csv').addEventListener('click', () => {
  const header = ['Waktu', 'Jenis', 'Kategori', 'Metode', 'Nominal', 'Keterangan'];
  const lines = [header.join(',')];
  state.transactions.forEach((t) => {
    lines.push([t.date, t.type, `"${t.category}"`, t.method, t.amount, `"${t.note.replace(/"/g, '""')}"`].join(','));
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Keuangan_Homebaked_${todayISO()}.csv`;
  a.click();
});

document.getElementById('btn-backup-json').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Backup_Homebaked_${todayISO()}.json`;
  a.click();
});

document.getElementById('input-restore-json').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (parsed.menu && parsed.transactions) {
        state = parsed;
        saveState();
        applyStoreSettingsToUI();
        updateUnpricedIndicators();
        renderPOSCategories();
        renderPOSMenu();
        renderFinance();
        updatePOBadge();
        showToast('Data berhasil dipulihkan!');
      }
    } catch {
      showToast('Format file backup tidak valid.');
    }
  };
  reader.readAsText(file);
});

// ==================== MANAJEMEN TOKO (PO, MENU, STOK) ====================
function updatePOBadge() {
  const pending = state.preOrders.filter((p) => p.status !== 'Selesai').length;
  const badge = document.getElementById('nav-po-badge');
  badge.textContent = pending;
  badge.hidden = pending === 0;
}
updatePOBadge();

function renderStore() {
  renderPOBoard();
  renderMenuManage();
  renderStockTable();
}

function renderPOBoard() {
  const board = document.getElementById('po-board');
  if (state.preOrders.length === 0) {
    board.innerHTML = `<div class="card"><p class="subtitle">Belum ada antrean Pre-Order. Buat pesanan dengan tipe <b>Pre-Order</b> di tab Kasir.</p></div>`;
    return;
  }

  board.innerHTML = state.preOrders
    .map(
      (po) => `
      <div class="po-card">
        <div class="cart-header">
          <strong>${po.id} — ${po.customer}</strong>
          <span class="po-status-badge status-${po.status}">${po.status}</span>
        </div>
        <div class="subtitle">Ambil/Kirim: <b>${po.pickupDate}</b></div>
        <div style="font-size:0.84rem">
          ${po.items.map((i) => `• ${i.name} (${i.variant}) x${i.qty}`).join('<br>')}
        </div>
        ${po.note ? `<div style="font-size:0.8rem; color:var(--accent)">Catatan: ${po.note}</div>` : ''}
        <div class="summary-row">
          <span>Total: <b>${rp(po.total)}</b></span>
          <select onchange="updatePOStatus('${po.id}', this.value)" style="padding:5px; border-radius:6px; border:1px solid var(--border)">
            ${['Antrean', 'Diproses', 'Siap', 'Selesai']
              .map((s) => `<option value="${s}" ${po.status === s ? 'selected' : ''}>${s}</option>`)
              .join('')}
          </select>
        </div>
      </div>`
    )
    .join('');
}

window.updatePOStatus = function (id, status) {
  const po = state.preOrders.find((p) => p.id === id);
  if (po) {
    po.status = status;
    saveState();
    updatePOBadge();
    renderPOBoard();
    showToast(`Status ${id} diubah ke ${status}`);
  }
};

function renderMenuManage() {
  const tbody = document.getElementById('menu-manage-tbody');
  tbody.innerHTML = state.menu
    .map((m) =>
      m.variants
        .map(
          (v, vIdx) => `
        <tr>
          <td>
            <input type="text" value="${m.name}" style="width:100%; min-width:160px; padding:4px 8px; border:1px solid var(--border); border-radius:6px; font-weight:600;"
              onchange="updateMenuName('${m.id}', this.value)" />
          </td>
          <td>${m.category}</td>
          <td>${v.label}</td>
          <td>
            <input type="number" value="${v.price || ''}" placeholder="Isi harga..." step="500" style="width:115px; padding:4px 6px; border:1px solid var(--border); border-radius:6px"
              onchange="updateMenuPrice('${m.id}', ${vIdx}, this.value)" />
          </td>
          <td>
            <button class="status-pill ${m.available ? 'ok' : 'low'}" onclick="toggleMenuAvail('${m.id}')">
              ${m.available ? 'Tersedia' : 'Habis'}
            </button>
          </td>
          <td class="text-center" style="white-space:nowrap;">
            <button type="button" class="btn-secondary btn-sm" onclick="openEditMenuModal('${m.id}')">✏️ Edit</button>
            <button type="button" class="btn-text-danger" onclick="deleteMenu('${m.id}')" style="margin-left:6px;">Hapus</button>
          </td>
        </tr>`
        )
        .join('')
    )
    .join('');
}

window.updateMenuName = function (id, newName) {
  const m = state.menu.find((x) => x.id === id);
  const trimmed = (newName || '').trim();
  if (m && trimmed) {
    m.name = trimmed;
    saveState();
    renderPOSMenu();
    renderMenuManage();
    renderSettingsTab();
    showToast(`Nama menu diubah menjadi "${trimmed}"`);
  }
};

window.updateMenuPrice = function (id, vIdx, val) {
  const m = state.menu.find((x) => x.id === id);
  if (m && m.variants[vIdx]) {
    m.variants[vIdx].price = Math.max(0, Number(val) || 0);
    saveState();
    updateUnpricedIndicators();
    renderPOSMenu();
    showToast(`Harga ${m.name} diperbarui`);
  }
};

window.toggleMenuAvail = function (id) {
  const m = state.menu.find((x) => x.id === id);
  if (m) {
    m.available = !m.available;
    saveState();
    renderMenuManage();
    renderPOSMenu();
  }
};

window.deleteMenu = function (id) {
  state.menu = state.menu.filter((x) => x.id !== id);
  saveState();
  updateUnpricedIndicators();
  renderMenuManage();
  renderPOSCategories();
  renderPOSMenu();
  showToast('Menu dihapus');
};

document.getElementById('add-menu-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('new-menu-name').value.trim();
  const category = document.getElementById('new-menu-cat').value;
  const variant = document.getElementById('new-menu-variant').value.trim();
  const price = Number(document.getElementById('new-menu-price').value) || 0;

  state.menu.push({
    id: 'm-' + Date.now(),
    name,
    category,
    available: true,
    variants: [{ label: variant, price }],
  });
  saveState();
  e.target.reset();
  updateUnpricedIndicators();
  renderMenuManage();
  renderPOSCategories();
  renderPOSMenu();
  showToast(`Menu ${name} ditambahkan!`);
});

function renderStockTable() {
  const tbody = document.getElementById('stock-tbody');
  tbody.innerHTML = state.stock
    .map((s) => {
      const low = s.qty <= s.min;
      return `
        <tr>
          <td><strong>${s.name}</strong></td>
          <td>${s.qty} ${s.unit}</td>
          <td>${s.min} ${s.unit}</td>
          <td><span class="status-pill ${low ? 'low' : 'ok'}">${low ? 'Menipis' : 'Aman'}</span></td>
          <td class="text-center">
            <button class="qty-btn" onclick="adjustStock('${s.id}', -1)">-</button>
            <button class="qty-btn" onclick="adjustStock('${s.id}', 1)">+</button>
          </td>
        </tr>`;
    })
    .join('');
}

window.adjustStock = function (id, delta) {
  const s = state.stock.find((x) => x.id === id);
  if (s) {
    s.qty = Math.max(0, s.qty + delta);
    saveState();
    renderStockTable();
  }
};

document.getElementById('add-stock-form').addEventListener('submit', (e) => {
  e.preventDefault();
  state.stock.push({
    id: 'stk-' + Date.now(),
    name: document.getElementById('new-stock-name').value.trim(),
    qty: Number(document.getElementById('new-stock-qty').value),
    unit: document.getElementById('new-stock-unit').value.trim(),
    min: Number(document.getElementById('new-stock-min').value),
  });
  saveState();
  e.target.reset();
  renderStockTable();
  showToast('Stok bahan ditambahkan!');
});

// ==================== PENGATURAN APLIKASI & FORM HARGA ====================
function renderSettingsTab() {
  const s = state.settings || DEFAULT_SETTINGS;
  document.getElementById('set-store-name').value = s.storeName;
  document.getElementById('set-store-addr').value = s.address;
  document.getElementById('set-store-wa').value = s.wa;
  document.getElementById('set-store-ig').value = s.ig;
  document.getElementById('set-store-hours').value = s.hours;

  // Urutkan agar menu yang belum ada harga (0) muncul paling atas
  const flatItems = [];
  state.menu.forEach((m) => {
    m.variants.forEach((v, vIdx) => {
      flatItems.push({ menu: m, variant: v, vIdx });
    });
  });
  flatItems.sort((a, b) => (a.variant.price > 0 ? 1 : 0) - (b.variant.price > 0 ? 1 : 0));

  const container = document.getElementById('bulk-price-form');
  container.innerHTML = flatItems
    .map(({ menu, variant, vIdx }) => {
      const needsPrice = !variant.price || variant.price <= 0;
      return `
        <div class="bulk-price-row ${needsPrice ? 'needs-price' : ''}">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong>${menu.name}</strong>
              <button type="button" class="menu-edit-btn" onclick="openEditMenuModal('${menu.id}')">✏️ Edit</button>
            </div>
            <div class="subtitle">${menu.category} • ${variant.label}</div>
          </div>
          <div>
            ${needsPrice ? '<span class="badge-inline-warn">Belum ada harga</span>' : '<span class="subtitle">Sudah terisi</span>'}
          </div>
          <div>
            <input type="number" class="bulk-price-input" data-id="${menu.id}" data-v="${vIdx}"
              value="${variant.price > 0 ? variant.price : ''}" placeholder="Isi harga (Rp)" min="0" step="500" />
          </div>
        </div>`;
    })
    .join('');
}

document.getElementById('btn-save-all-prices').addEventListener('click', () => {
  const inputs = document.querySelectorAll('.bulk-price-input');
  inputs.forEach((inp) => {
    const m = state.menu.find((x) => x.id === inp.dataset.id);
    const vIdx = Number(inp.dataset.v);
    if (m && m.variants[vIdx]) {
      m.variants[vIdx].price = Math.max(0, Number(inp.value) || 0);
    }
  });
  saveState();
  updateUnpricedIndicators();
  renderPOSMenu();
  renderSettingsTab();
  showToast('Semua perubahan harga berhasil disimpan!');
});

document.getElementById('store-settings-form').addEventListener('submit', (e) => {
  e.preventDefault();
  state.settings = {
    storeName: document.getElementById('set-store-name').value.trim(),
    address: document.getElementById('set-store-addr').value.trim(),
    wa: document.getElementById('set-store-wa').value.trim(),
    ig: document.getElementById('set-store-ig').value.trim(),
    hours: document.getElementById('set-store-hours').value.trim(),
  };
  saveState();
  applyStoreSettingsToUI();
  showToast('Pengaturan toko diperbarui!');
});

// ==================== ASISTEN HOMEBAKED ====================
function renderAssistantInsights() {
  const today = todayISO();
  const todayRev = state.transactions
    .filter((t) => t.type === 'income' && t.date.slice(0, 10) === today)
    .reduce((s, t) => s + t.amount, 0);
  const lowStocks = state.stock.filter((s) => s.qty <= s.min);
  const pendingPO = state.preOrders.filter((p) => p.status !== 'Selesai');

  const insights = [
    `📈 <b>Omzet Hari Ini:</b> ${rp(todayRev)}`,
    `🧁 <b>Pre-Order Aktif:</b> ${pendingPO.length} pesanan menunggu/diproses`,
    lowStocks.length > 0
      ? `⚠️ <b>Perlu Restock (${lowStocks.length}):</b> ${lowStocks.map((s) => s.name).join(', ')}`
      : `✅ <b>Stok Bahan:</b> Semua bahan & kemasan dalam kondisi aman`,
  ];
  document.getElementById('auto-insights').innerHTML = insights.map((i) => `<div>${i}</div>`).join('');
}

document.getElementById('btn-refresh-insights').addEventListener('click', renderAssistantInsights);

function answerAssistant(q) {
  const lower = q.toLowerCase();
  const today = todayISO();
  const todayInc = state.transactions.filter((t) => t.type === 'income' && t.date.slice(0, 10) === today);
  const todayRev = todayInc.reduce((s, t) => s + t.amount, 0);
  const todayExp = state.transactions
    .filter((t) => t.type === 'expense' && t.date.slice(0, 10) === today)
    .reduce((s, t) => s + t.amount, 0);

  if (lower.includes('omzet') || lower.includes('penjualan') || lower.includes('laba')) {
    return `Hari ini ada ${todayInc.length} transaksi pemasukan dengan total omzet ${rp(todayRev)} dan pengeluaran ${rp(todayExp)}. Laba bersih sementara hari ini: ${rp(todayRev - todayExp)}.`;
  }
  if (lower.includes('laris') || lower.includes('terlaris') || lower.includes('favorit')) {
    const counts = {};
    state.transactions.forEach((t) => {
      (t.items || []).forEach((i) => {
        counts[i.name] = (counts[i.name] || 0) + i.qty;
      });
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3);
    if (sorted.length === 0) return 'Belum ada data penjualan yang tercatat di kasir. Mulai transaksi di tab Kasir untuk melihat menu terlaris!';
    return `Top menu terlaris Homebaked saat ini: ${sorted.map(([n, c], idx) => `${idx + 1}. ${n} (${c}x)`).join(', ')}.`;
  }
  if (lower.includes('stok') || lower.includes('bahan') || lower.includes('menipis')) {
    const low = state.stock.filter((s) => s.qty <= s.min);
    if (low.length === 0) return 'Semua stok bahan baku dan kemasan (cup, botol 1L, toples) masih di atas batas minimum!';
    return `Ada ${low.length} item yang menipis dan perlu segera dibeli: ${low.map((s) => `${s.name} (sisa ${s.qty} ${s.unit})`).join(', ')}.`;
  }
  if (lower.includes('po') || lower.includes('pre-order') || lower.includes('antrean')) {
    const active = state.preOrders.filter((p) => p.status !== 'Selesai');
    if (active.length === 0) return 'Tidak ada antrean Pre-Order yang tertunda saat ini.';
    return `Ada ${active.length} PO aktif: ${active.map((p) => `${p.id} (${p.customer}, ambil ${p.pickupDate} - ${p.status})`).join('; ')}.`;
  }
  return 'Saya bisa bantu cek laporan (omzet, menu terlaris, stok, PO) maupun <b>mengedit isi aplikasi langsung</b> (harus disetujui di pop-up). Contoh perintah:<br>• <i>Ubah harga Brownies Cup jadi 16000</i><br>• <i>Tambah menu Matcha Cake harga 45000</i><br>• <i>Catat pengeluaran beli susu 120000</i><br>• <i>Ubah jam buka jadi 09:00 - 21:00 WITA</i><br>• <i>Ubah mode tampilan ke hp</i>';
}

function appendChat(role, text) {
  const log = document.getElementById('assistant-chat-log');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.innerHTML = role === 'bot' ? `<strong>Asisten Homebaked:</strong> ${text}` : text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

document.getElementById('assistant-chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('assistant-input');
  const q = input.value.trim();
  if (!q) return;
  input.value = '';
  if (typeof handleAssistantInput === 'function') {
    handleAssistantInput(q);
  } else {
    appendChat('user', q);
    appendChat('bot', answerAssistant(q));
  }
});

document.querySelectorAll('.prompt-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = btn.dataset.q;
    if (typeof handleAssistantInput === 'function') {
      handleAssistantInput(q);
    } else {
      appendChat('user', q);
      appendChat('bot', answerAssistant(q));
    }
  });
});

function calcHPP() {
  const bahan = Number(document.getElementById('hpp-bahan').value) || 0;
  const kemasan = Number(document.getElementById('hpp-kemasan').value) || 0;
  const ops = Number(document.getElementById('hpp-ops').value) || 0;
  const porsi = Math.max(1, Number(document.getElementById('hpp-porsi').value) || 1);
  const margin = Number(document.getElementById('hpp-margin').value) || 50;

  document.getElementById('hpp-margin-label').textContent = margin + '%';
  const hppUnit = Math.round((bahan + kemasan + ops) / porsi);
  const sellPrice = Math.ceil((hppUnit * (1 + margin / 100)) / 500) * 500;
  const profit = sellPrice - hppUnit;

  document.getElementById('hpp-per-unit').textContent = rp(hppUnit);
  document.getElementById('hpp-sell-price').textContent = rp(sellPrice);
  document.getElementById('hpp-profit-unit').textContent = rp(profit);
}

['hpp-bahan', 'hpp-kemasan', 'hpp-ops', 'hpp-porsi', 'hpp-margin'].forEach((id) => {
  document.getElementById(id).addEventListener('input', calcHPP);
});
calcHPP();

document.querySelectorAll('.copy-tpl').forEach((btn) => {
  btn.addEventListener('click', () => {
    const txt = document.getElementById(btn.dataset.target).textContent;
    navigator.clipboard.writeText(txt);
    showToast('Teks template disalin!');
  });
});

// ==================== INIT ====================
applyStoreSettingsToUI();
updateUnpricedIndicators();
renderPOSCategories();
renderPOSMenu();
renderCart();
renderAssistantInsights();

// ==================== SINKRONISASI GOOGLE DRIVE ====================
const DRIVE_FOLDER_ID = '14edd14u4mIlOKKuZvgYKseQX_aS9GJ4o';
const DRIVE_DB_FILENAME = 'homebaked_db.json';

const GAS_TEMPLATE = `const FOLDER_ID = '${DRIVE_FOLDER_ID}';
const DB_NAME = '${DRIVE_DB_FILENAME}';

function getOrCreateFile() {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  const files = folder.getFilesByName(DB_NAME);
  if (files.hasNext()) return files.next();
  return folder.createFile(DB_NAME, '{}', MimeType.PLAIN_TEXT);
}

function doGet() {
  const file = getOrCreateFile();
  return ContentService.createTextOutput(file.getBlob().getDataAsString())
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const file = getOrCreateFile();
  file.setContent(e.postData.contents);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: new Date().toISOString() }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

function updateDriveSyncBadge(statusText, isOk = true) {
  const badge = document.getElementById('drive-sync-badge');
  if (!badge) return;
  badge.textContent = statusText;
  badge.className = 'status-pill ' + (isOk ? 'ok' : 'low');
}

async function pushToDrive(silent = false) {
  const url = state.settings?.gasUrl;
  if (!url) {
    if (!silent) showToast('Masukkan URL Web App Apps Script terlebih dahulu.');
    return;
  }
  try {
    updateDriveSyncBadge('Menyimpan...', true);
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(state),
    });
    updateDriveSyncBadge('Tersinkron ke Drive', true);
    if (!silent) showToast('Database berhasil disimpan ke Google Drive!');
  } catch (err) {
    updateDriveSyncBadge('Gagal Sync', false);
    if (!silent) showToast('Gagal menyimpan ke Google Drive.');
  }
}

async function pullFromDrive() {
  const url = state.settings?.gasUrl;
  if (!url) {
    showToast('Masukkan URL Web App Apps Script terlebih dahulu.');
    return;
  }
  try {
    updateDriveSyncBadge('Mengambil data...', true);
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.menu) {
      const keepGasUrl = state.settings.gasUrl;
      const keepAuto = state.settings.autoSync;
      state = data;
      state.settings = { ...DEFAULT_SETTINGS, ...(state.settings || {}), gasUrl: keepGasUrl, autoSync: keepAuto };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      applyStoreSettingsToUI();
      updateUnpricedIndicators();
      renderPOSCategories();
      renderPOSMenu();
      renderSettingsTab();
      updatePOBadge();
      updateDriveSyncBadge('Terhubung ke Drive', true);
      showToast('Database berhasil ditarik dari Google Drive!');
    } else {
      updateDriveSyncBadge('File kosong', false);
      showToast('File di Drive belum berisi data valid.');
    }
  } catch (err) {
    updateDriveSyncBadge('Gagal Tarik Data', false);
    showToast('Gagal mengambil data dari Google Drive.');
  }
}

// Override saveState agar auto-sync ke Google Drive jika aktif
const _origSaveState = saveState;
saveState = function () {
  _origSaveState();
  if (state.settings?.gasUrl && state.settings?.autoSync) {
    pushToDrive(true);
  }
};

// Populate Drive settings when tab opened
const _origRenderSettingsTab = renderSettingsTab;
renderSettingsTab = function () {
  _origRenderSettingsTab();
  const s = state.settings || DEFAULT_SETTINGS;
  document.getElementById('set-gas-url').value = s.gasUrl || '';
  document.getElementById('set-auto-sync').checked = s.autoSync !== false;
  updateDriveSyncBadge(s.gasUrl ? 'Terhubung ke Drive' : 'Lokal', !!s.gasUrl);
};

document.getElementById('drive-sync-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  state.settings.gasUrl = document.getElementById('set-gas-url').value.trim();
  state.settings.autoSync = document.getElementById('set-auto-sync').checked;
  _origSaveState();
  updateDriveSyncBadge(state.settings.gasUrl ? 'Terhubung ke Drive' : 'Lokal', !!state.settings.gasUrl);
  showToast('Konfigurasi Google Drive disimpan!');
});

document.getElementById('btn-copy-gas-code')?.addEventListener('click', () => {
  navigator.clipboard.writeText(GAS_TEMPLATE);
  showToast('Kode Google Apps Script disalin ke clipboard!');
});

document.getElementById('btn-push-drive')?.addEventListener('click', () => pushToDrive(false));
document.getElementById('btn-pull-drive')?.addEventListener('click', () => pullFromDrive());

// ==================== WHATSAPP NOTA PELANGGAN & LAPORAN ADMIN ====================
function formatWaNumber(raw) {
  let num = (raw || '').replace(/\D/g, '');
  if (!num) return '';
  if (num.startsWith('0')) num = '62' + num.slice(1);
  else if (!num.startsWith('62')) num = '62' + num;
  return num;
}

let currentReceiptText = '';

const _origOpenReceiptModal = openReceiptModal;
openReceiptModal = function (data) {
  _origOpenReceiptModal(data);
  const s = state.settings || DEFAULT_SETTINGS;
  const waLines = [
    `*NOTA BELANJA ${s.storeName.toUpperCase()}*`,
    `No: ${data.orderNo} (${data.orderType})`,
    `Tanggal: ${new Date(data.date).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}`,
    `Pelanggan: ${data.custName}`,
    `-------------------------`,
    ...data.items.map((i) => `• ${i.name} (${i.variant}) x${i.qty} = ${rp(i.price * i.qty)}`),
    `-------------------------`,
    data.discount > 0 ? `Subtotal: ${rp(data.subtotal)}\nDiskon: -${rp(data.discount)}` : '',
    `*Total Bayar: ${rp(data.total)}* (${data.paymentMethod})`,
    data.paymentMethod === 'Tunai' ? `Dibayar: ${rp(data.cashReceived)} | Kembali: ${rp(data.change)}` : '',
    ``,
    `Terima kasih sudah berbelanja di ${s.storeName}, ${s.address}!`,
  ].filter(Boolean).join('\n');

  currentReceiptText = waLines;
  const waInput = document.getElementById('receipt-wa-input');
  if (waInput) {
    waInput.value = data.custWa || '';
    updateReceiptWaLink();
  }
};

function updateReceiptWaLink() {
  const waInput = document.getElementById('receipt-wa-input');
  const waBtn = document.getElementById('btn-wa-receipt');
  if (!waInput || !waBtn) return;
  const phone = formatWaNumber(waInput.value);
  waBtn.href = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(currentReceiptText)}`
    : `https://wa.me/?text=${encodeURIComponent(currentReceiptText)}`;
}

document.getElementById('receipt-wa-input')?.addEventListener('input', updateReceiptWaLink);

function generateAdminReportText(period = 'today') {
  const s = state.settings || DEFAULT_SETTINGS;
  const today = todayISO();
  const thisMonth = today.slice(0, 7);
  const isToday = period === 'today';

  const txs = state.transactions.filter((t) =>
    isToday ? t.date.slice(0, 10) === today : t.date.slice(0, 7) === thisMonth
  );

  let rev = 0, exp = 0, txCount = 0;
  let cashIn = 0, digitalIn = 0;
  const itemCounts = {};

  txs.forEach((t) => {
    if (t.type === 'income') {
      rev += Number(t.amount);
      txCount++;
      if (t.method === 'Tunai') cashIn += Number(t.amount);
      else digitalIn += Number(t.amount);
      (t.items || []).forEach((i) => {
        itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty;
      });
    } else {
      exp += Number(t.amount);
    }
  });

  const profit = rev - exp;
  const margin = rev > 0 ? Math.round((profit / rev) * 100) : 0;
  const topItems = Object.entries(itemCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const lowStocks = state.stock.filter((st) => st.qty <= st.min);
  const pendingPO = state.preOrders.filter((p) => p.status !== 'Selesai');

  const labelPeriode = isToday
    ? `Harian (${new Date().toLocaleDateString('id-ID', { dateStyle: 'medium' })})`
    : `Bulanan (${new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })})`;

  return [
    `*LAPORAN KEUANGAN ${s.storeName.toUpperCase()}*`,
    `Periode: ${labelPeriode}`,
    `=========================`,
    `• Omzet Penjualan: *${rp(rev)}* (${txCount} transaksi)`,
    `  - Tunai: ${rp(cashIn)}`,
    `  - QRIS / Transfer: ${rp(digitalIn)}`,
    `• Pengeluaran: *${rp(exp)}*`,
    `• Laba Bersih: *${rp(profit)}* (Margin ${margin}%)`,
    `=========================`,
    topItems.length > 0
      ? `*Menu Terlaris:*\n${topItems.map(([n, c], idx) => `  ${idx + 1}. ${n} (${c}x)`).join('\n')}`
      : `*Menu Terlaris:* Belum ada penjualan`,
    `*Antrean PO Aktif:* ${pendingPO.length} pesanan`,
    lowStocks.length > 0
      ? `[!] *Stok Menipis:* ${lowStocks.map((st) => `${st.name} (${st.qty} ${st.unit})`).join(', ')}`
      : `[OK] *Stok Bahan:* Aman semua`,
  ].join('\n');
}

function renderAdminReportPreview() {
  const periodEl = document.getElementById('wa-report-period');
  const adminInput = document.getElementById('report-admin-wa');
  const previewEl = document.getElementById('wa-report-preview');
  const sendBtn = document.getElementById('btn-send-wa-report');
  if (!periodEl || !adminInput || !previewEl || !sendBtn) return;

  if (!adminInput.value) {
    adminInput.value = (state.settings && state.settings.wa) || DEFAULT_SETTINGS.wa;
  }
  const text = generateAdminReportText(periodEl.value);
  previewEl.value = text;

  const phone = formatWaNumber(adminInput.value);
  sendBtn.href = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text)}`;
}

document.getElementById('wa-report-period')?.addEventListener('change', renderAdminReportPreview);
document.getElementById('report-admin-wa')?.addEventListener('input', renderAdminReportPreview);
document.getElementById('btn-copy-wa-report')?.addEventListener('click', () => {
  const txt = document.getElementById('wa-report-preview').value;
  navigator.clipboard.writeText(txt);
  showToast('Laporan keuangan disalin!');
});

const _origRenderAssistantInsights = renderAssistantInsights;
renderAssistantInsights = function () {
  _origRenderAssistantInsights();
  renderAdminReportPreview();
};
renderAdminReportPreview();

// ==================== MODE TAMPILAN (OTOMATIS / HP / DESKTOP) ====================
const VIEW_MODE_KEY = 'homebaked_view_mode';

function applyViewMode(mode) {
  localStorage.setItem(VIEW_MODE_KEY, mode);
  document.body.classList.remove('view-mobile', 'view-desktop');
  if (mode === 'mobile') document.body.classList.add('view-mobile');
  if (mode === 'desktop') document.body.classList.add('view-desktop');

  const sel = document.getElementById('view-mode-select');
  if (sel) sel.value = mode;

  const mobBtn = document.getElementById('btn-toggle-view-mode');
  if (mobBtn) {
    mobBtn.textContent = mode === 'desktop' ? '📱 Mode HP' : '💻 Desktop';
  }
}

document.getElementById('view-mode-select')?.addEventListener('change', (e) => {
  applyViewMode(e.target.value);
  showToast('Mode tampilan diubah');
});

document.getElementById('btn-toggle-view-mode')?.addEventListener('click', () => {
  const cur = localStorage.getItem(VIEW_MODE_KEY) || 'auto';
  const next = cur === 'desktop' ? 'mobile' : 'desktop';
  applyViewMode(next);
  showToast(next === 'mobile' ? 'Mode HP aktif' : 'Mode Desktop aktif');
});

// Sinkronisasi navigasi bawah HP (.mob-nav-btn) & header HP
document.querySelectorAll('.mob-nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

const _origSwitchTab = switchTab;
switchTab = function (tabName) {
  _origSwitchTab(tabName);
  document.querySelectorAll('.mob-nav-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  const cartBar = document.getElementById('mobile-cart-bar');
  if (cartBar) {
    const qtyTotal = cart.reduce((s, c) => s + c.qty, 0);
    cartBar.hidden = tabName !== 'kasir' || qtyTotal === 0;
  }
};

const _origApplyStoreSettingsToUI = applyStoreSettingsToUI;
applyStoreSettingsToUI = function () {
  _origApplyStoreSettingsToUI();
  const s = state.settings || DEFAULT_SETTINGS;
  const mn = document.getElementById('mob-store-name');
  const ma = document.getElementById('mob-store-addr');
  if (mn) mn.textContent = s.storeName;
  if (ma) ma.textContent = s.address;
};

const _origUpdatePOBadge = updatePOBadge;
updatePOBadge = function () {
  _origUpdatePOBadge();
  const pending = state.preOrders.filter((p) => p.status !== 'Selesai').length;
  const mb = document.getElementById('mob-po-badge');
  if (mb) { mb.textContent = pending; mb.hidden = pending === 0; }
};

const _origUpdateUnpricedIndicators = updateUnpricedIndicators;
updateUnpricedIndicators = function () {
  _origUpdateUnpricedIndicators();
  let count = 0;
  state.menu.forEach((m) => m.variants.forEach((v) => { if (!v.price || v.price <= 0) count++; }));
  const mp = document.getElementById('mob-price-badge');
  if (mp) { mp.textContent = count; mp.hidden = count === 0; }
};

const _origRenderCart = renderCart;
renderCart = function () {
  _origRenderCart();
  const bar = document.getElementById('mobile-cart-bar');
  const sum = document.getElementById('mobile-cart-summary');
  if (!bar || !sum) return;
  const qtyTotal = cart.reduce((s, c) => s + c.qty, 0);
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const discount = Math.max(0, Number(document.getElementById('cart-discount')?.value) || 0);
  const total = Math.max(0, subtotal - discount);
  sum.textContent = `🛒 ${qtyTotal} item • ${rp(total)}`;
  const isKasirActive = document.getElementById('tab-kasir')?.classList.contains('active');
  bar.hidden = !isKasirActive || qtyTotal === 0;
};

document.getElementById('mobile-cart-bar')?.addEventListener('click', () => {
  document.querySelector('.pos-cart')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Init Mode Tampilan & Badge HP
applyViewMode(localStorage.getItem(VIEW_MODE_KEY) || 'auto');
applyStoreSettingsToUI();
updatePOBadge();
updateUnpricedIndicators();

// ==================== ASISTEN COMMAND ENGINE & MODAL KONFIRMASI ====================
let pendingAssistantAction = null;

function parseIndoNumber(str) {
  if (!str) return NaN;
  const clean = str.toLowerCase().replace(/\s+/g, '');
  const m = clean.match(/(\d+(?:[.,]\d+)?)(rb|ribu|k|jt|juta)?/);
  if (!m) return NaN;
  let rawNum = m[1];
  const suffix = m[2] || '';
  if (suffix) {
    rawNum = rawNum.replace(',', '.');
    let val = parseFloat(rawNum);
    if (suffix === 'rb' || suffix === 'ribu' || suffix === 'k') val *= 1000;
    if (suffix === 'jt' || suffix === 'juta') val *= 1000000;
    return Math.round(val);
  }
  return Number(rawNum.replace(/\./g, '').replace(/,/g, ''));
}

function findMenuAndVariant(phrase) {
  const lower = phrase.toLowerCase().trim();
  const sortedMenus = [...state.menu].sort((a, b) => b.name.length - a.name.length);
  let matchedMenu = sortedMenus.find((m) => lower.includes(m.name.toLowerCase()));
  if (!matchedMenu) {
    const tokens = lower.split(/\s+/).filter((t) => t.length >= 3);
    let bestScore = 0;
    state.menu.forEach((m) => {
      const mLower = m.name.toLowerCase();
      let score = 0;
      tokens.forEach((t) => {
        if (mLower.includes(t)) score += t.length;
      });
      if (score > bestScore) {
        bestScore = score;
        matchedMenu = m;
      }
    });
    if (bestScore < 4) matchedMenu = null;
  }
  if (!matchedMenu) return null;

  let matchedVariant = matchedMenu.variants.find((v) => lower.includes(v.label.toLowerCase()));
  if (!matchedVariant && /\b1l\b/i.test(lower)) {
    matchedVariant = matchedMenu.variants.find((v) => v.label.toLowerCase().includes('1 liter'));
  }
  return { menu: matchedMenu, variant: matchedVariant || null };
}

function refreshAllViewsAfterAssistantEdit() {
  saveState();
  applyStoreSettingsToUI();
  updateUnpricedIndicators();
  updatePOBadge();
  renderPOSCategories();
  renderPOSMenu();
  renderMenuManage();
  renderStockTable();
  renderFinance();
  renderPOBoard();
  renderSettingsTab();
  renderAssistantInsights();
  renderAdminReportPreview();
}

function parseAssistantCommand(raw) {
  let text = raw.trim().replace(/^(?:tolong|coba|bisa|mohon|saya\s+mau|aku\s+mau|mau|silakan|harap)\s+/i, '').trim();
  const lower = text.toLowerCase();

  // 1. Ubah Mode Tampilan
  const modeMatch = lower.match(/(?:ubah|ganti|set|aktifkan|pindah|edit)\s+(?:tampilan\s+)?(?:mode\s+)?(?:tampilan\s+)?(?:ke\s+|jadi\s+|menjadi\s+)?(hp|mobile|desktop|pc|laptop|otomatis|auto)/);
  if (modeMatch) {
    const rawMode = modeMatch[1];
    const targetMode = (rawMode === 'hp' || rawMode === 'mobile') ? 'mobile' : (rawMode === 'otomatis' || rawMode === 'auto' ? 'auto' : 'desktop');
    const modeLabel = targetMode === 'mobile' ? 'Mode HP' : targetMode === 'desktop' ? 'Mode Desktop' : 'Otomatis (HP / PC)';
    return {
      badge: 'Edit Tampilan Dashboard',
      detailHtml: `Ubah <strong>Mode Tampilan</strong> aplikasi menjadi <strong>${modeLabel}</strong>.`,
      botConfirmMsg: `Mode tampilan berhasil diubah ke <b>${modeLabel}</b>.`,
      execute: () => applyViewMode(targetMode),
    };
  }

  // 2. Edit Profil Toko / Dashboard
  const storeNameMatch = text.match(/(?:ubah|ganti|edit|set)\s+nama\s+(?:toko|usaha|dashboard)\s+(?:(?:jadi|menjadi|ke)\s+)?(.+)/i);
  if (storeNameMatch) {
    const val = storeNameMatch[1].trim();
    const oldVal = state.settings.storeName;
    return {
      badge: 'Edit Profil Toko',
      detailHtml: `Nama Toko:<br>Dari: <b>${oldVal}</b><br>Menjadi: <b>${val}</b>`,
      botConfirmMsg: `Nama toko berhasil diubah menjadi <b>${val}</b>.`,
      execute: () => { state.settings.storeName = val; },
    };
  }

  const addrMatch = text.match(/(?:ubah|ganti|edit|set)\s+alamat\s+(?:toko\s+)?(?:(?:jadi|menjadi|ke)\s+)?(.+)/i);
  if (addrMatch) {
    const val = addrMatch[1].trim();
    const oldVal = state.settings.address;
    return {
      badge: 'Edit Profil Toko',
      detailHtml: `Alamat Toko:<br>Dari: <b>${oldVal}</b><br>Menjadi: <b>${val}</b>`,
      botConfirmMsg: `Alamat toko berhasil diubah menjadi <b>${val}</b>.`,
      execute: () => { state.settings.address = val; },
    };
  }

  const waMatch = text.match(/(?:ubah|ganti|edit|set)\s+(?:no\.?\s*|nomor\s*)?(?:wa|whatsapp)\s+(?:admin\s+|toko\s+)?(?:(?:jadi|menjadi|ke)\s+)?([0-9+\-\s]{8,})/i);
  if (waMatch) {
    const val = waMatch[1].trim();
    const oldVal = state.settings.wa;
    return {
      badge: 'Edit Profil Toko',
      detailHtml: `Nomor WhatsApp Admin:<br>Dari: <b>${oldVal}</b><br>Menjadi: <b>${val}</b>`,
      botConfirmMsg: `Nomor WhatsApp admin berhasil diubah menjadi <b>${val}</b>.`,
      execute: () => { state.settings.wa = val; },
    };
  }

  const igMatch = text.match(/(?:ubah|ganti|edit|set)\s+(?:akun\s+|username\s+)?(?:ig|instagram)\s+(?:toko\s+)?(?:(?:jadi|menjadi|ke)\s+)?(@?[a-zA-Z0-9._]+)/i);
  if (igMatch) {
    let val = igMatch[1].trim();
    if (!val.startsWith('@')) val = '@' + val;
    const oldVal = state.settings.ig;
    return {
      badge: 'Edit Profil Toko',
      detailHtml: `Instagram Toko:<br>Dari: <b>${oldVal}</b><br>Menjadi: <b>${val}</b>`,
      botConfirmMsg: `Instagram toko berhasil diubah menjadi <b>${val}</b>.`,
      execute: () => { state.settings.ig = val; },
    };
  }

  const hoursMatch = text.match(/(?:ubah|ganti|edit|set)\s+jam\s+(?:buka|operasional)\s+(?:(?:jadi|menjadi|ke)\s+)?(.+)/i);
  if (hoursMatch) {
    const val = hoursMatch[1].trim();
    const oldVal = state.settings.hours;
    return {
      badge: 'Edit Profil Toko',
      detailHtml: `Jam Operasional:<br>Dari: <b>${oldVal}</b><br>Menjadi: <b>${val}</b>`,
      botConfirmMsg: `Jam operasional berhasil diubah menjadi <b>${val}</b>.`,
      execute: () => { state.settings.hours = val; },
    };
  }

  // 2b. Toggle Auto-Sync Google Drive
  const syncMatch = lower.match(/(aktifkan|nyalakan|hidupkan|matikan|nonaktifkan|disable|enable)\s+(?:fitur\s+)?auto[\s-]?sync(?:\s+drive)?/);
  if (syncMatch) {
    const enable = ['aktifkan', 'nyalakan', 'hidupkan', 'enable'].includes(syncMatch[1]);
    return {
      badge: 'Pengaturan Google Drive',
      detailHtml: `Ubah status <b>Auto-Sync Google Drive</b> menjadi <b>${enable ? 'Aktif' : 'Nonaktif'}</b>.`,
      botConfirmMsg: `Auto-Sync Google Drive berhasil <b>${enable ? 'diaktifkan' : 'dinonaktifkan'}</b>.`,
      execute: () => { state.settings.autoSync = enable; },
    };
  }

  // 2c. Set Diskon Kasir
  const discMatch = text.match(/(?:ubah|ganti|edit|set|atur)\s+diskon(?:\s+kasir)?\s+(?:(?:jadi|menjadi|ke|sebesar)\s+)?(\d[\d.,]*(?:\s*(?:rb|ribu|k))?)$/i);
  if (discMatch) {
    const discVal = parseIndoNumber(discMatch[1]);
    if (!isNaN(discVal) && discVal >= 0) {
      return {
        badge: 'Edit Diskon Kasir',
        detailHtml: `Set nominal <b>Diskon Kasir</b> menjadi <b>${rp(discVal)}</b>.`,
        botConfirmMsg: `Diskon kasir berhasil diatur menjadi <b>${rp(discVal)}</b>.`,
        execute: () => {
          const el = document.getElementById('cart-discount');
          if (el) el.value = discVal;
          updateTotals();
        },
      };
    }
  }

  // 3. Ubah Status Pre-Order
  const poMatch = text.match(/(?:ubah|ganti|set|update|edit)\s+(?:status\s+)?(?:po\s+)?(HB-\d+)\s+(?:(?:jadi|menjadi|ke)\s+)?(antrean|diproses|siap|selesai)/i);
  if (poMatch) {
    const poId = poMatch[1].toUpperCase();
    const newStatus = poMatch[2].charAt(0).toUpperCase() + poMatch[2].slice(1).toLowerCase();
    const po = state.preOrders.find((p) => p.id.toUpperCase() === poId);
    if (!po) {
      return { errorMsg: `Pre-Order dengan kode <b>${poId}</b> tidak ditemukan.` };
    }
    return {
      badge: 'Update Antrean PO',
      detailHtml: `Pesanan <b>${po.id}</b> (${po.customer}):<br>Status dari <b>${po.status}</b> menjadi <b>${newStatus}</b>.`,
      botConfirmMsg: `Status PO <b>${po.id}</b> berhasil diperbarui menjadi <b>${newStatus}</b>.`,
      execute: () => { po.status = newStatus; },
    };
  }

  // 4. Catat Keuangan (Pengeluaran / Pemasukan)
  const finMatch = text.match(/^(?:catat|tambah|input)\s+(pengeluaran|belanja|pemasukan|modal)\s+(.+?)\s+(\d[\d.,]*(?:\s*(?:rb|ribu|k|jt|juta))?)$/i);
  if (finMatch) {
    const kindWord = finMatch[1].toLowerCase();
    const isExp = kindWord === 'pengeluaran' || kindWord === 'belanja';
    const note = finMatch[2].trim();
    const amount = parseIndoNumber(finMatch[3]);
    if (!isNaN(amount) && amount > 0) {
      return {
        badge: isExp ? 'Catat Pengeluaran Kas' : 'Catat Pemasukan Kas',
        detailHtml: `Jenis: <b>${isExp ? 'Pengeluaran' : 'Pemasukan'}</b><br>Keterangan: <b>${note}</b><br>Nominal: <b>${rp(amount)}</b> (Tunai)`,
        botConfirmMsg: `${isExp ? 'Pengeluaran' : 'Pemasukan'} <b>"${note}"</b> sebesar <b>${rp(amount)}</b> telah dicatat ke Buku Kas.`,
        execute: () => {
          state.transactions.unshift({
            id: 'tx-' + Date.now(),
            date: new Date().toISOString(),
            type: isExp ? 'expense' : 'income',
            method: 'Tunai',
            category: isExp ? 'Bahan Baku Kue & Kopi' : 'Lainnya',
            amount,
            note,
          });
        },
      };
    }
  }

  // 5. Tambah Varian Baru ke Menu yang Sudah Ada
  const addVarMatch = text.match(/^tambah(?:kan)?\s+varian\s+(.+?)\s+harga\s+(\d[\d.,]*(?:\s*(?:rb|ribu|k|jt|juta))?)\s+(?:di|pada|untuk|ke)\s+(?:menu\s+)?(.+)$/i);
  if (addVarMatch) {
    const varLabel = addVarMatch[1].trim();
    const varPrice = parseIndoNumber(addVarMatch[2]);
    const found = findMenuAndVariant(addVarMatch[3]);
    if (!found) return { errorMsg: `Menu <b>"${addVarMatch[3]}"</b> tidak ditemukan di katalog.` };
    const targetMenu = found.menu;
    return {
      badge: 'Tambah Varian Menu',
      detailHtml: `Menu: <b>${targetMenu.name}</b><br>Varian Baru: <b>${varLabel}</b><br>Harga: <b>${rp(varPrice)}</b>`,
      botConfirmMsg: `Varian <b>${varLabel} (${rp(varPrice)})</b> berhasil ditambahkan ke menu <b>${targetMenu.name}</b>.`,
      execute: () => {
        targetMenu.variants.push({ label: varLabel, price: isNaN(varPrice) ? 0 : varPrice });
      },
    };
  }

  // 5b. Tambah Menu Baru
  const addMenuMatch = text.match(/^tambah(?:kan)?\s+menu\s+(.+?)(?:\s+kategori\s+(coffee|non-coffee|tea\s*&\s*kurma|cake|dessert|cookies|bundling))?(?:\s+varian\s+([a-z0-9\s]+?))?(?:\s+harga\s+(\d[\d.,]*(?:\s*(?:rb|ribu|k|jt|juta))?))?$/i);
  if (addMenuMatch) {
    const name = addMenuMatch[1].trim();
    const rawCat = (addMenuMatch[2] || 'Cake').trim();
    const catMap = {
      'coffee': 'Coffee', 'non-coffee': 'Non-Coffee', 'tea & kurma': 'Tea & Kurma',
      'cake': 'Cake', 'dessert': 'Dessert', 'cookies': 'Cookies', 'bundling': 'Bundling',
    };
    const category = catMap[rawCat.toLowerCase()] || 'Cake';
    const variantLabel = (addMenuMatch[3] || 'Reguler').trim();
    const price = addMenuMatch[4] ? parseIndoNumber(addMenuMatch[4]) : 0;
    return {
      badge: 'Tambah Menu Baru',
      detailHtml: `Menu: <b>${name}</b><br>Kategori: <b>${category}</b><br>Varian: <b>${variantLabel}</b><br>Harga: <b>${price > 0 ? rp(price) : 'Rp 0 (belum diisi)'}</b>`,
      botConfirmMsg: `Menu baru <b>${name} (${variantLabel})</b> berhasil ditambahkan dengan harga <b>${rp(price)}</b>.`,
      execute: () => {
        state.menu.push({
          id: 'm-' + Date.now(),
          name,
          category,
          available: true,
          variants: [{ label: variantLabel, price: isNaN(price) ? 0 : price }],
        });
      },
    };
  }

  // 6. Hapus Menu
  const delMenuMatch = text.match(/^hapus\s+menu\s+(.+)$/i);
  if (delMenuMatch) {
    const found = findMenuAndVariant(delMenuMatch[1]);
    if (!found) return { errorMsg: `Menu <b>"${delMenuMatch[1]}"</b> tidak ditemukan di katalog.` };
    const targetMenu = found.menu;
    return {
      badge: 'Hapus Menu',
      detailHtml: `Hapus menu <b>${targetMenu.name}</b> (${targetMenu.category}) secara permanen dari katalog.`,
      botConfirmMsg: `Menu <b>${targetMenu.name}</b> berhasil dihapus dari katalog.`,
      execute: () => {
        state.menu = state.menu.filter((m) => m.id !== targetMenu.id);
      },
    };
  }

  // 6b. Edit / Ubah Nama Menu
  const renameMatch = text.match(/(?:ubah|ganti|edit|revisi|update|rename)\s+(?:nama\s+)?(?:menu\s+)?(.+?)\s+(?:jadi|menjadi|ke|=)\s+(.+)/i);
  if (renameMatch && !/\bharga\b|\bkategori\b|\bstatus\b|\bstok\b|\bjam\b|\balamat\b|\bwa\b|\bwhatsapp\b|\big\b|\bmode\b/i.test(lower)) {
    const oldPhrase = renameMatch[1].trim();
    const newName = renameMatch[2].trim();
    if (newName && isNaN(Number(newName.replace(/\./g, '')))) {
      const found = findMenuAndVariant(oldPhrase);
      if (!found) {
        return { errorMsg: `Menu <b>"${oldPhrase}"</b> tidak ditemukan di katalog. Pastikan nama menu yang ingin diubah sesuai.` };
      }
      const targetMenu = found.menu;
      const oldName = targetMenu.name;
      return {
        badge: 'Edit Nama Menu',
        detailHtml: `Ubah Nama Menu:<br>Dari: <b>${oldName}</b><br>Menjadi: <b>${newName}</b>`,
        botConfirmMsg: `Nama menu berhasil diubah dari <b>${oldName}</b> menjadi <b>${newName}</b>.`,
        execute: () => { targetMenu.name = newName; },
      };
    }
  }

  // 6c. Edit Kategori Menu
  const catMatch = text.match(/(?:ubah|ganti|edit|pindah|set)\s+kategori\s+(?:menu\s+)?(.+?)\s+(?:jadi|menjadi|ke)\s+(coffee|non-coffee|tea\s*&\s*kurma|cake|dessert|cookies|bundling)/i);
  if (catMatch) {
    const found = findMenuAndVariant(catMatch[1]);
    if (!found) return { errorMsg: `Menu <b>"${catMatch[1]}"</b> tidak ditemukan.` };
    const catMap = {
      'coffee': 'Coffee', 'non-coffee': 'Non-Coffee', 'tea & kurma': 'Tea & Kurma',
      'cake': 'Cake', 'dessert': 'Dessert', 'cookies': 'Cookies', 'bundling': 'Bundling',
    };
    const newCat = catMap[catMatch[2].toLowerCase().trim()] || catMatch[2];
    const targetMenu = found.menu;
    const oldCat = targetMenu.category;
    return {
      badge: 'Edit Kategori Menu',
      detailHtml: `Menu <b>${targetMenu.name}</b>:<br>Kategori dari <b>${oldCat}</b> menjadi <b>${newCat}</b>.`,
      botConfirmMsg: `Kategori menu <b>${targetMenu.name}</b> diubah menjadi <b>${newCat}</b>.`,
      execute: () => { targetMenu.category = newCat; },
    };
  }

  // 7. Tandai Menu Habis / Tersedia
  const availMatch = text.match(/^(?:tandai|ubah|set|buat|edit)\s+(?:menu\s+)?(.+?)\s+(?:(?:jadi|menjadi|status)\s+)?(habis|kosong|tersedia|ada)$/i);
  if (availMatch) {
    const found = findMenuAndVariant(availMatch[1]);
    if (!found) return { errorMsg: `Menu <b>"${availMatch[1]}"</b> tidak ditemukan.` };
    const statusWord = availMatch[2].toLowerCase();
    const nextAvail = statusWord === 'tersedia' || statusWord === 'ada';
    const targetMenu = found.menu;
    return {
      badge: 'Ubah Ketersediaan Menu',
      detailHtml: `Menu <b>${targetMenu.name}</b>:<br>Status dari <b>${targetMenu.available ? 'Tersedia' : 'Habis'}</b> menjadi <b>${nextAvail ? 'Tersedia' : 'Habis'}</b>.`,
      botConfirmMsg: `Status menu <b>${targetMenu.name}</b> diubah menjadi <b>${nextAvail ? 'Tersedia' : 'Habis'}</b>.`,
      execute: () => { targetMenu.available = nextAvail; },
    };
  }

  // 8. Edit / Ubah Harga Menu (fleksibel: dengan atau tanpa kata "jadi")
  const priceMatch = text.match(/(?:ubah|ganti|edit|set|atur|revisi|update)\s+harga\s+(.+?)\s+(?:(?:jadi|menjadi|ke|sebesar|=)\s+)?(\d[\d.,]*(?:\s*(?:rb|ribu|k|jt|juta))?)$/i)
    || text.match(/^(?:harga\s+)?(.+?)\s+(?:harganya\s+)?(?:jadi|menjadi|ke|=)\s+(\d[\d.,]*(?:\s*(?:rb|ribu|k|jt|juta))?)$/i);
  if (priceMatch) {
    const targetPhrase = priceMatch[1].replace(/^harga\s+/i, '').trim();
    const newPrice = parseIndoNumber(priceMatch[2]);
    if (isNaN(newPrice) || newPrice < 0) {
      return { errorMsg: 'Nominal harga tidak valid. Contoh: <i>Ubah harga Brownies Cup jadi 16000</i>.' };
    }
    const found = findMenuAndVariant(targetPhrase);
    if (!found) {
      return { errorMsg: `Menu untuk <b>"${targetPhrase}"</b> tidak ditemukan. Pastikan nama menu sesuai katalog.` };
    }
    const { menu, variant } = found;
    if (!variant && menu.variants.length > 1) {
      const listVar = menu.variants.map((v) => v.label).join(', ');
      return { errorMsg: `Menu <b>${menu.name}</b> punya beberapa varian (${listVar}). Sebutkan variannya, misal: <i>Ubah harga ${menu.name} ${menu.variants[0].label} jadi ${newPrice}</i>.` };
    }
    const targetVar = variant || menu.variants[0];
    return {
      badge: 'Edit Harga Menu',
      detailHtml: `Menu: <b>${menu.name}</b> (${targetVar.label})<br>Harga Lama: <b>${rp(targetVar.price)}</b><br>Harga Baru: <b>${rp(newPrice)}</b>`,
      botConfirmMsg: `Harga <b>${menu.name} (${targetVar.label})</b> berhasil diubah dari ${rp(targetVar.price)} menjadi <b>${rp(newPrice)}</b>.`,
      execute: () => { targetVar.price = newPrice; },
    };
  }

  // 9. Update Batas Minimum Stok
  const minStockMatch = text.match(/(?:ubah|ganti|edit|set|atur)\s+(?:batas\s+)?(?:min|minimum)\s+stok\s+(.+?)\s+(?:(?:jadi|menjadi|ke)\s+)?(\d+(?:[.,]\d+)?)$/i);
  if (minStockMatch) {
    const namePhrase = minStockMatch[1].toLowerCase().trim();
    const val = Math.max(0, Number(minStockMatch[2].replace(',', '.')));
    const stk = state.stock.find((s) => s.name.toLowerCase().includes(namePhrase))
      || state.stock.find((s) => namePhrase.split(/\s+/).some((w) => w.length >= 3 && s.name.toLowerCase().includes(w)));
    if (!stk) return { errorMsg: `Bahan/kemasan <b>"${minStockMatch[1]}"</b> tidak ditemukan di daftar stok.` };
    return {
      badge: 'Edit Batas Minimum Stok',
      detailHtml: `Item: <b>${stk.name}</b><br>Batas Minimum Lama: <b>${stk.min} ${stk.unit}</b><br>Batas Minimum Baru: <b>${val} ${stk.unit}</b>`,
      botConfirmMsg: `Batas minimum stok <b>${stk.name}</b> diubah menjadi <b>${val} ${stk.unit}</b>.`,
      execute: () => { stk.min = val; },
    };
  }

  // 9b. Update Stok Bahan
  const stockMatch = text.match(/^(tambah|kurang|kurangi|set|ubah|edit)\s+stok\s+(.+?)\s+(?:(?:sebanyak|jadi|ke)\s+)?(\d+(?:[.,]\d+)?)$/i);
  if (stockMatch) {
    const op = stockMatch[1].toLowerCase();
    const namePhrase = stockMatch[2].toLowerCase().trim();
    const val = Number(stockMatch[3].replace(',', '.'));
    const stk = state.stock.find((s) => s.name.toLowerCase().includes(namePhrase))
      || state.stock.find((s) => namePhrase.split(/\s+/).some((w) => w.length >= 3 && s.name.toLowerCase().includes(w)));
    if (!stk) {
      return { errorMsg: `Bahan/kemasan <b>"${stockMatch[2]}"</b> tidak ditemukan di daftar stok.` };
    }
    const nextQty = op === 'tambah' ? stk.qty + val : (op === 'kurang' || op === 'kurangi' ? Math.max(0, stk.qty - val) : Math.max(0, val));
    return {
      badge: 'Update Stok Bahan',
      detailHtml: `Item: <b>${stk.name}</b><br>Stok Lama: <b>${stk.qty} ${stk.unit}</b><br>Stok Baru: <b>${nextQty} ${stk.unit}</b>`,
      botConfirmMsg: `Stok <b>${stk.name}</b> berhasil diperbarui menjadi <b>${nextQty} ${stk.unit}</b>.`,
      execute: () => { stk.qty = nextQty; },
    };
  }

  // 10. Panduan Pintar jika User Bermaksud Mengedit tapi Format Belum Lengkap
  if (/^(?:ubah|ganti|edit|revisi|rename|set|atur|perbarui|update|tambah|hapus)\b/i.test(text)) {
    return {
      errorMsg: `Saya mengerti Anda ingin mengubah pengaturan/data, tetapi formatnya belum lengkap. Berikut contoh perintah yang langsung bisa saya jalankan:<br>• <i>Ubah nama menu Brownies jadi Brownies Panggang</i><br>• <i>Ubah harga Brownies Cup jadi 16000</i><br>• <i>Ubah kategori Brownies jadi Dessert</i><br>• <i>Tambah varian Box harga 50000 di menu Brownies</i><br>• <i>Ubah nama toko jadi Homebaked Soppeng</i><br>• <i>Ubah jam buka jadi 09:00 - 21:00 WITA</i><br>• <i>Set diskon kasir jadi 5000</i><br>• <i>Aktifkan auto sync</i>`,
    };
  }

  return null;
}

function openAssistantConfirmModal(action) {
  pendingAssistantAction = action;
  document.getElementById('confirm-action-type').textContent = action.badge || 'Edit Aplikasi';
  document.getElementById('confirm-action-detail').innerHTML = action.detailHtml;
  document.getElementById('assistant-confirm-modal').hidden = false;
}

function closeAssistantConfirmModal() {
  document.getElementById('assistant-confirm-modal').hidden = true;
  pendingAssistantAction = null;
}

function handleAssistantInput(q) {
  appendChat('user', q);
  const cmd = parseAssistantCommand(q);
  if (cmd) {
    if (cmd.errorMsg) {
      appendChat('bot', cmd.errorMsg);
    } else {
      appendChat('bot', `Saya menyiapkan perubahan <b>${cmd.badge}</b>. Silakan cek pop-up konfirmasi untuk menyetujui atau membatalkan.`);
      openAssistantConfirmModal(cmd);
    }
    return;
  }
  appendChat('bot', answerAssistant(q));
}

document.getElementById('btn-approve-action')?.addEventListener('click', () => {
  if (!pendingAssistantAction) return;
  const action = pendingAssistantAction;
  action.execute();
  refreshAllViewsAfterAssistantEdit();
  closeAssistantConfirmModal();
  appendChat('bot', `[Disetujui] ${action.botConfirmMsg}`);
  showToast('Perubahan dari Asisten berhasil diterapkan!');
});

document.getElementById('btn-cancel-action')?.addEventListener('click', () => {
  if (!pendingAssistantAction) return;
  const badge = pendingAssistantAction.badge;
  closeAssistantConfirmModal();
  appendChat('bot', `[Dibatalkan] Perubahan <b>${badge}</b> dibatalkan. Tidak ada data yang diubah.`);
  showToast('Perubahan dibatalkan.');
});

document.getElementById('btn-close-confirm')?.addEventListener('click', () => {
  if (pendingAssistantAction) {
    const badge = pendingAssistantAction.badge;
    closeAssistantConfirmModal();
    appendChat('bot', `[Dibatalkan] Perubahan <b>${badge}</b> dibatalkan.`);
  } else {
    closeAssistantConfirmModal();
  }
});

// ==================== MODAL EDIT MENU & HARGA LANGSUNG ====================
function addEditVariantRow(label = '', price = '') {
  const list = document.getElementById('edit-menu-variants-list');
  if (!list) return;
  const row = document.createElement('div');
  row.className = 'edit-variant-row';
  row.innerHTML = `
    <input type="text" class="ev-label" value="${String(label).replace(/"/g, '&quot;')}" placeholder="Varian (misal: Cup)" required />
    <input type="number" class="ev-price" value="${price > 0 ? price : ''}" placeholder="Harga (Rp)" min="0" step="500" />
    <button type="button" class="btn-remove-var" title="Hapus varian">&times;</button>
  `;
  row.querySelector('.btn-remove-var').addEventListener('click', () => {
    if (list.children.length <= 1) {
      showToast('Minimal harus ada 1 varian.');
      return;
    }
    row.remove();
  });
  list.appendChild(row);
}

window.openEditMenuModal = function (menuId) {
  const m = state.menu.find((x) => x.id === menuId);
  if (!m) return;
  document.getElementById('edit-menu-id').value = m.id;
  document.getElementById('edit-menu-name').value = m.name;
  document.getElementById('edit-menu-cat').value = m.category;
  document.getElementById('edit-menu-avail').value = m.available ? 'true' : 'false';
  const list = document.getElementById('edit-menu-variants-list');
  list.innerHTML = '';
  (m.variants && m.variants.length ? m.variants : [{ label: 'Reguler', price: 0 }]).forEach((v) => {
    addEditVariantRow(v.label, v.price);
  });
  document.getElementById('edit-menu-modal').hidden = false;
};

function closeEditMenuModal() {
  document.getElementById('edit-menu-modal').hidden = true;
}

document.getElementById('btn-add-edit-variant')?.addEventListener('click', () => addEditVariantRow('', ''));
document.getElementById('btn-close-edit-menu')?.addEventListener('click', closeEditMenuModal);
document.getElementById('btn-cancel-edit-menu')?.addEventListener('click', closeEditMenuModal);

document.getElementById('edit-menu-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('edit-menu-id').value;
  const m = state.menu.find((x) => x.id === id);
  if (!m) return;
  const newName = document.getElementById('edit-menu-name').value.trim();
  const newCat = document.getElementById('edit-menu-cat').value;
  const newAvail = document.getElementById('edit-menu-avail').value === 'true';
  const rows = document.querySelectorAll('#edit-menu-variants-list .edit-variant-row');
  const newVariants = [];
  rows.forEach((r) => {
    const lbl = r.querySelector('.ev-label').value.trim();
    const prc = Math.max(0, Number(r.querySelector('.ev-price').value) || 0);
    if (lbl) newVariants.push({ label: lbl, price: prc });
  });
  if (!newName || newVariants.length === 0) {
    showToast('Nama menu dan minimal 1 varian wajib diisi.');
    return;
  }
  m.name = newName;
  m.category = newCat;
  m.available = newAvail;
  m.variants = newVariants;
  refreshAllViewsAfterAssistantEdit();
  closeEditMenuModal();
  showToast(`Menu "${newName}" berhasil diperbarui!`);
});
