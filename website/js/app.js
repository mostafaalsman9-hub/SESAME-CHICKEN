import productsData from '../data/products.json';

const $ = (id) => document.getElementById(id);

const PHONE = '201026656385';

let lang = 'ar';
let category = 'all';
let products = productsData.products;
let cart = JSON.parse(localStorage.getItem('noir_cart') || '[]');

const categories = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'burgers', ar: 'برجر', en: 'Burgers' },
  { id: 'pizza', ar: 'بيتزا', en: 'Pizza' },
  { id: 'pasta', ar: 'باستا', en: 'Pasta' },
  { id: 'sides', ar: 'إضافات', en: 'Sides' },
  { id: 'drinks', ar: 'مشروبات', en: 'Drinks' }
];

const translations = {
  ar: {
    home: 'الرئيسية',
    menu: 'القائمة',
    offers: 'العروض',
    eyebrow: 'THE ART OF TASTE',
    heroTitle: 'مش مجرد أكل..<br>دي حكاية <span>طعم.</span>',
    heroDescription: 'اكتشف تجربة مختلفة، حيث يلتقي الإبداع بأجود المكونات.',
    explore: 'اكتشف القائمة ←',
    special: 'OUR SPECIALTIES',
    featuredTitle: 'اختياراتنا المميزة',
    menuLabel: 'DISCOVER OUR MENU',
    menuTitle: 'قائمة الطعام',
    offerTitle: 'لحظات تستحق الاحتفال',
    offerDescription: 'اكتشف عروضنا واستمتع بتجربة استثنائية.',
    yourCart: 'سلة مشترياتك',
    total: 'الإجمالي',
    search: 'ابحث عن وجبتك...',
    add: 'أضف للسلة',
    unavailable: 'غير متاح',
    empty: 'سلتك فارغة',
    notes: 'ملاحظات إضافية...',
    checkout: 'اطلب الآن عبر واتساب',
    orderTitle: 'طلب جديد من NOIR',
    quantity: 'الكمية',
    discount: 'خصم'
  },
  en: {
    home: 'Home',
    menu: 'Menu',
    offers: 'Offers',
    eyebrow: 'THE ART OF TASTE',
    heroTitle: 'More than food..<br>It is a <span>story.</span>',
    heroDescription: 'Discover a unique experience where creativity meets premium ingredients.',
    explore: 'Explore Menu →',
    special: 'OUR SPECIALTIES',
    featuredTitle: 'Our Signature Dishes',
    menuLabel: 'DISCOVER OUR MENU',
    menuTitle: 'Our Menu',
    offerTitle: 'Moments Worth Celebrating',
    offerDescription: 'Discover our offers and enjoy an exceptional experience.',
    yourCart: 'Your Cart',
    total: 'Total',
    search: 'Search for your meal...',
    add: 'Add to cart',
    unavailable: 'Unavailable',
    empty: 'Your cart is empty',
    notes: 'Additional notes...',
    checkout: 'Order via WhatsApp',
    orderTitle: 'New Order from NOIR',
    quantity: 'Quantity',
    discount: 'OFF'
  }
};

function t(key) {
  return translations[lang][key] || key;
}

function money(value) {
  return `${Number(value).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} EGP`;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function getName(product) {
  return lang === 'ar' ? product.name : product.nameEn;
}

function getDescription(product) {
  return lang === 'ar' ? product.description : product.descriptionEn;
}

function mediaHTML(product) {
  const url = escapeHTML(product.image);

  if (product.mediaType === 'video') {
    return `
      <video
        src="${url}"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-label="${escapeHTML(getName(product))}">
      </video>`;
  }

  return `<img src="${url}" alt="${escapeHTML(getName(product))}" loading="lazy">`;
}

function productCard(product) {
  const discount = product.oldPrice > product.price
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return `
    <article class="product-card">
      <div class="product-media">
        ${mediaHTML(product)}
        ${discount ? `<span class="discount-badge">${discount}% ${t('discount')}</span>` : ''}
      </div>

      <div class="product-info">
        <h3>${escapeHTML(getName(product))}</h3>
        <p>${escapeHTML(getDescription(product))}</p>

        <div class="product-bottom">
          <div>
            <span class="price">${money(product.price)}</span>
            ${discount ? `<span class="old-price">${money(product.oldPrice)}</span>` : ''}
          </div>

          <button
            class="add-btn"
            data-add="${product.id}"
            ${product.available ? '' : 'disabled'}>
            ${product.available ? t('add') : t('unavailable')}
          </button>
        </div>
      </div>
    </article>`;
}

function renderFeatured() {
  const featured = products.filter(p => p.featured && p.available);

  $('featuredProducts').innerHTML = featured
    .map(p => `
      <article class="featured-card">
        ${mediaHTML(p)}
        <div class="featured-info">
          <h3>${escapeHTML(getName(p))}</h3>
          <p>${money(p.price)}</p>
        </div>
      </article>
    `).join('');
}

function renderCategories() {
  $('categories').innerHTML = categories.map(c => `
    <button
      class="category-btn ${category === c.id ? 'active' : ''}"
      data-category="${c.id}">
      ${lang === 'ar' ? c.ar : c.en}
    </button>
  `).join('');
}

function renderProducts() {
  const query = $('searchInput').value.trim().toLowerCase();

  const filtered = products.filter(p => {
    const matchesCategory = category === 'all' || p.category === category;

    const matchesSearch = [
      p.name,
      p.nameEn,
      p.description,
      p.descriptionEn
    ].some(value => String(value || '').toLowerCase().includes(query));

    return matchesCategory && matchesSearch && p.available;
  });

  $('productsGrid').innerHTML = filtered.length
    ? filtered.map(productCard).join('')
    : `<p>${lang === 'ar' ? 'لا توجد منتجات مطابقة.' : 'No matching products.'}</p>`;
}

function saveCart() {
  localStorage.setItem('noir_cart', JSON.stringify(cart));
}

function addToCart(id) {
  const product = products.find(p => p.id === Number(id));

  if (!product || !product.available) return;

  const item = cart.find(p => p.id === product.id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }

  saveCart();
  renderCart();
  $('cartOverlay').classList.add('open');
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === Number(id));

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== Number(id));
  }

  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  $('cartCount').textContent = count;

  const validItems = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.id)
  })).filter(item => item.product);

  const total = validItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  $('cartItems').innerHTML = validItems.length
    ? validItems.map(item => `
      <div class="cart-item">
        <div>
          <strong>${escapeHTML(getName(item.product))}</strong>
          <p class="price">${money(item.product.price * item.quantity)}</p>
        </div>

        <div class="quantity-controls">
          <button data-change="${item.id}" data-amount="-1">−</button>
          <span>${item.quantity}</span>
          <button data-change="${item.id}" data-amount="1">+</button>
        </div>
      </div>
    `).join('')
    : `<p>${t('empty')}</p>`;

  $('cartTotal').textContent = money(total);
}

function checkout() {
  const items = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.id)
  })).filter(item => item.product && item.product.available);

  if (!items.length) {
    alert(t('empty'));
    return;
  }

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const address = $('customerAddress').value.trim();
  const location = $('customerLocation').value.trim();
  const notes = $('orderNotes').value.trim();

  const lines = items.map(item => {
    const p = item.product;
    return [
      `🍽️ ${getName(p)}`,
      `🔖 كود الوجبة: ${p.code || 'بدون كود'}`,
      `🔢 الكمية: ${item.quantity}`,
      `💵 سعر الوحدة: ${money(p.price)}`,
      `💰 الإجمالي: ${money(p.price * item.quantity)}`
    ].join('\n');
  });

  const message = [
    '🍗 *SESAME CHICKEN*',
    '━━━━━━━━━━━━━━━━━━',
    '❤️ أهلاً بيكم! عندي طلب جديد',
    '',
    '🛒 *تفاصيل الطلب:*',
    '',
    ...lines.flatMap(line => [line, '']),
    '━━━━━━━━━━━━━━━━━━',
    `💰 *الإجمالي النهائي: ${money(total)}*`,
    '',
    '📍 *بيانات التوصيل:*',
    `🏠 العنوان: ${address || 'لم يتم تحديد العنوان'}`,
    `🗺️ اللوكيشن: ${location || 'لم يتم إرسال اللوكيشن'}`,
    '',
    `📝 ملاحظات: ${notes || 'لا توجد'}`,
    '',
    '🙏 شكراً لاختياركم Sesame Chicken!',
    'نتمنى لكم وجبة لذيذة ❤️'
  ];

  window.open(
    `https://wa.me/${PHONE}?text=${encodeURIComponent(message.join('\n'))}`,
    '_blank'
  );
}

function changeLanguage() {
  lang = lang === 'ar' ? 'en' : 'ar';

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  $('languageBtn').textContent = lang === 'ar' ? 'EN' : 'عربي';
  $('searchInput').placeholder = t('search');
  $('orderNotes').placeholder = t('notes');

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    element.innerHTML = t(key);
  });

  renderAll();
}

function renderAll() {
  renderFeatured();
  renderCategories();
  renderProducts();
  renderCart();
}

document.addEventListener('click', event => {
  const add = event.target.closest('[data-add]');
  const change = event.target.closest('[data-change]');
  const cat = event.target.closest('[data-category]');

  if (add) addToCart(add.dataset.add);

  if (change) {
    changeQuantity(change.dataset.change, Number(change.dataset.amount));
  }

  if (cat) {
    category = cat.dataset.category;
    renderCategories();
    renderProducts();
  }
});

$('languageBtn').addEventListener('click', changeLanguage);

$('cartBtn').addEventListener('click', () => {
  $('cartOverlay').classList.add('open');
});

$('closeCart').addEventListener('click', () => {
  $('cartOverlay').classList.remove('open');
});

$('cartOverlay').addEventListener('click', event => {
  if (event.target === $('cartOverlay')) {
    $('cartOverlay').classList.remove('open');
  }
});

$('searchInput').addEventListener('input', renderProducts);
$('checkoutBtn').addEventListener('click', checkout);

renderAll();
