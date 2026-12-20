const rupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
    value,
  );
const priceNumber = (value) => Number(String(value).replace(/\D/g, ''));
const categoryIcons = {
  'AI & Chatbot': '✦',
  Streaming: '▶',
  'VPN & Keamanan': '⌾',
  'Akun & Email': '@',
  'Sosial Media': '♡',
  'Developer & Cloud': '⌘',
  'Desain & Kreatif': '◇',
  Produktivitas: '✓',
  'Lisensi & Kredit': '▣',
  Pendidikan: '⌂',
};
let categories = Object.keys(categoryIcons);

const categorySymbols = {
  'AI & Chatbot': 'M10 4l2.3 6.7L19 13l-6.7 2.3L10 22l-2.3-6.7L1 13l6.7-2.3zM19 2v6m-3-3h6',
  Streaming: 'M9 7.5l7 4.5-7 4.5zM22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z',
  'VPN & Keamanan': 'M12 2l8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5zM9 12l2 2 4-5',
  'Akun & Email': 'M2 5h20v14H2zM2 5l10 8L22 5',
  'Sosial Media': 'M4 16a9 9 0 1 1 4 4l-6 2zM8 12h.01M12 12h.01M16 12h.01',
  'Developer & Cloud': 'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  'Desain & Kreatif': 'M16 4l4 4M3 21l5-1L22 6l-4-4L4 16zM4 16l4 4',
  Produktivitas: 'M10 5h11M10 12h11M10 19h11M2 5l2 2 3-4m-5 9 2 2 3-4m-5 9 2 2 3-4',
  'Lisensi & Kredit': 'M2 5h20v14H2zM2 10h20M6 15h4',
  Pendidikan: 'M1 9l11-6 11 6-11 6zM5 12v6q7 5 14 0v-6m3-2v7',
};
const showcaseIds = ['googleaiultra12b', 'gptplus1b', 'geminipro18b', 'ccpro12b', 'claudepro1bpriv'];
const soldCounts = { gptplus1b: 823, googleaiultra12b: 1342, ccpro1b: 3214, ccpro12b: 2415, geminipro18b: 703 };
const soldCount = (id) => soldCounts[id] ?? (401 + [...String(id)].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 919, 0));
const soldLabel = (p) => `${soldCount(p.id).toLocaleString('id-ID')} terjual`;
const html = window.escapeHTML;
let currentCategory = 'Semua';

const appLogo = (p) => {
  const logo = (p.logo || 'assets/logos/default.svg').replace('/gemini.svg', '/gemini-color.svg');
  return `<span class="app-icon"><img src="${html(logo)}" alt="" onerror="this.onerror=null;this.src='assets/logos/default.svg'"></span>`;
};
const card = (p) => `<article class="product-card ${p.stock === 0 ? 'sold-out' : ''}">
  <div class="product-top">${appLogo(p)}<div class="meta">${html(p.cat)}</div></div>
  <h3>${html(p.name)}</h3>
  <div class="sold-count">${soldLabel(p)}</div>
  <div class="stock"><span>Stok ${p.stock === 0 ? 'habis' : p.stock.toLocaleString('id-ID')}</span><span>${p.stock === 0 ? 'Tidak tersedia' : 'Tersedia'}</span></div>
  <div class="platforms">${p.platforms.map((x) => `<span>${html(x)}</span>`).join('')}</div>
  <div class="buy-row">
    <strong>${html(p.price)}</strong>
    <button class="buy-btn" data-id="${html(p.id)}" aria-label="${p.stock === 0 ? 'Stok habis' : 'Beli Sekarang'} ${html(p.name)}" ${p.stock === 0 ? 'disabled' : ''}>${p.stock === 0 ? 'Stok habis' : 'Beli Sekarang'}</button>
  </div>
</article>`;

const miniCard = (p) => {
  const title = html(p.name).replace(/(\d+ (?:Bulan|Hari))/, '<span class="mini-duration">$1</span>');
  return `<button type="button" class="mini-product" data-id="${html(p.id)}" aria-label="Beli ${html(p.name)}, ${html(p.price)}" ${p.stock === 0 ? 'disabled' : ''}>
  ${appLogo(p)}
  <b>${title}</b>
  <small>${html(p.cat)}</small>
  <span class="sold-count">${soldLabel(p)}</span>
  <strong>${html(p.price)}</strong>
  <svg class="icon mini-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>
</button>`;
};

const categoryCard = (name) => {
  const count = products.filter((p) => p.cat === name).length;
  return `<button class="category" data-category="${html(name)}" ${count === 0 ? 'disabled' : ''}>
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${categorySymbols[name] || 'M3 3h18v18H3z'}"/></svg>
    <span><b>${html(name)}</b><small>${count} aplikasi</small></span>
  </button>`;
};

const renderProducts = (category = 'Semua') => {
  currentCategory = category;
  const list = products
    .filter((p) => category === 'Semua' || p.cat === category)
    .sort((a, b) => a.name.localeCompare(b.name, 'id', { sensitivity: 'base', numeric: true }));
  document.querySelector('#featuredGrid').innerHTML = list.map(card).join('');
  document.querySelectorAll('[data-category]').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.category === category);
  });
};

const renderStoreViews = () => {
  document.querySelector('#miniProducts').innerHTML = showcaseIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .map(miniCard)
    .join('');
  document.querySelector('#categories').innerHTML = categories.map(categoryCard).join('');
  renderProducts(products.some((p) => p.cat === currentCategory) ? currentCategory : 'Semua');
};
renderStoreViews();
const loadProductsFromSheet = async () => {
  try {
    const url =
      'https://docs.google.com/spreadsheets/d/1dyW3QKEym3DSIzpJR0ESSyY8IGfdHBktggS8aUJezkc/gviz/tq?tqx=out:json&gid=0';
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error('Sheet tidak bisa dibaca');
    const raw = await response.text();
    const payload = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf(')')));
    if (payload.status !== 'ok') throw new Error('Format sheet tidak valid');
    const previous = new Map(products.map((p) => [p.id, p]));
    const next = payload.table.rows
      .map((row) => row.c || [])
      .map((c) => ({
        id: c[0]?.v,
        name: c[1]?.v,
        stock: Number(c[2]?.v),
        price: Number(c[3]?.v),
        cat: c[4]?.v,
      }))
      .filter((p) => p.id && p.name && p.cat && Number.isFinite(p.stock) && Number.isFinite(p.price))
      .map((p) => {
        const old = previous.get(p.id) || {};
        return {
          ...old,
          ...p,
          price: rupiah(p.price),
          rating: old.rating || '4.7',
          platforms: old.platforms || ['Web'],
          icon: old.icon || categoryIcons[p.cat] || '▣',
          color: old.color || '#555',
          featured: old.featured || false,
          logo: old.logo || 'assets/logos/default.svg',
        };
      });
    if (!next.length) throw new Error('Sheet tidak memiliki produk valid');
    products.splice(0, products.length, ...next);
    categories = [...new Set([...Object.keys(categoryIcons), ...next.map((p) => p.cat)])];
    renderStoreViews();
  } catch (error) {
    console.warn('Data sheet belum termuat; memakai data lokal.', error);
  }
};
loadProductsFromSheet();
const modal = document.querySelector('#checkoutModal');
const openCheckout = (id) => {
  const product = products.find((p) => p.id === id);
  if (!product || product.stock === 0) return;
  document.querySelector('#productName').value = product.name;
  document.querySelector('#productPrice').value = priceNumber(product.price);
  document.querySelector('#productDisplay').value = `${product.name} — ${product.price}`;
  modal.showModal();
};

const nav = document.querySelector('#mainNav');
const menu = document.querySelector('#menuToggle');
const toggleMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
};

document.addEventListener('click', (e) => {
  const buy = e.target.closest('.buy-btn,.mini-product');
  if (buy) openCheckout(buy.dataset.id);
  if (e.target.closest('[data-close-modal]')) modal.close();
  if (e.target.closest('#menuToggle')) toggleMenu(!nav.classList.contains('open'));
  else if (nav.classList.contains('open')) toggleMenu(false);
  if (e.target.closest('a[href="#pilihan"]') && currentCategory !== 'Semua') renderProducts();
  const category = e.target.closest('[data-category]');
  if (category) {
    const name = category.dataset.category;
    renderProducts(currentCategory === name ? 'Semua' : name);
    document.querySelector('#pilihan').scrollIntoView();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggleMenu(false);
});
document.querySelector('#checkoutForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const submit = form.querySelector('[type="submit"]');
  const original = submit.innerHTML;
  submit.disabled = true;
  submit.textContent = 'Menyimpan pesanan…';
  try {
    const data = new FormData(form);
    const unique = Math.floor(Math.random() * 999) + 1;
    const invoice = `PDS-${crypto.randomUUID().replaceAll('-', '').toUpperCase()}`;
    const order = {
      invoice,
      product: String(data.get('product')),
      base_price: Number(data.get('price')),
      unique_code: unique,
      customer: String(data.get('customer')).trim(),
      whatsapp: String(data.get('whatsapp')).trim(),
      email: String(data.get('email')).trim(),
      note: String(data.get('note')).trim(),
      status: 'pending',
    };
    await window.insertOrder(order);
    location.href = `payment.html?invoice=${encodeURIComponent(invoice)}`;
  } catch (error) {
    window.alert(error.message || 'Pesanan gagal disimpan. Coba lagi.');
    submit.disabled = false;
    submit.innerHTML = original;
  }
});
