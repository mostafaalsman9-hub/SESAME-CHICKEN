import originalData from '../../website/data/products.json';

const $ = id => document.getElementById(id);
const STORAGE_KEY = 'sesame_chicken_admin_products';

let products;

try {
  products = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(originalData.products);
} catch {
  products = structuredClone(originalData.products);
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  render();
}

function render() {
  $('totalProducts').textContent = products.length;
  $('availableProducts').textContent = products.filter(p => p.available).length;
  $('unavailableProducts').textContent = products.filter(p => !p.available).length;

  const query = $('searchInput').value.trim().toLowerCase();

  const filtered = products.filter(p =>
    `${p.name} ${p.nameEn} ${p.code}`.toLowerCase().includes(query)
  );

  $('productsList').innerHTML = filtered.map(p => `
    <article class="product-row">
      <img src="${escapeHTML(p.image)}" alt="">
      <div class="product-info">
        <h3>${escapeHTML(p.name)}</h3>
        <p>${escapeHTML(p.nameEn)} · ${escapeHTML(p.code || '')} · ${Number(p.price)} EGP</p>
        <div class="status ${p.available ? '' : 'off'}">
          ${p.available ? '● متاحة للطلب' : '● غير متاحة'}
        </div>
      </div>
      <div class="product-actions">
        <button class="edit-btn" data-edit="${p.id}">تعديل</button>
        <button class="delete-btn" data-delete="${p.id}">حذف</button>
      </div>
    </article>
  `).join('') || '<p>لا توجد منتجات مطابقة.</p>';
}

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;',
    '"': '&quot;', "'": '&#39;'
  })[char]);
}

function openForm(product = null) {
  $('productForm').reset();
  $('productId').value = product?.id ?? '';
  $('modalTitle').textContent = product ? 'تعديل وجبة' : 'إضافة وجبة';

  const fields = [
    'name', 'nameEn', 'description', 'descriptionEn',
    'price', 'oldPrice', 'category', 'image', 'mediaType'
  ];

  for (const field of fields) {
    $(field).value = product?.[field] ?? (
      field === 'oldPrice' ? 0 :
      field === 'mediaType' ? 'image' : ''
    );
  }

  $('featured').checked = product?.featured ?? false;
  $('available').checked = product?.available ?? true;
  $('modal').classList.remove('hidden');
}

function closeForm() {
  $('modal').classList.add('hidden');
}

$('addProductBtn').addEventListener('click', () => openForm());
$('closeModal').addEventListener('click', closeForm);
$('searchInput').addEventListener('input', render);

$('productsList').addEventListener('click', event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) {
    const product = products.find(p => p.id === Number(editId));
    if (product) openForm(product);
  }

  if (deleteId) {
    const product = products.find(p => p.id === Number(deleteId));
    if (product && confirm(`هل تريد حذف ${product.name}؟`)) {
      products = products.filter(p => p.id !== Number(deleteId));
      save();
    }
  }
});

$('productForm').addEventListener('submit', event => {
  event.preventDefault();

  const id = $('productId').value
    ? Number($('productId').value)
    : Math.max(0, ...products.map(p => Number(p.id))) + 1;

  const old = products.find(p => p.id === id);

  const product = {
    id,
    code: old?.code || `SC-${String(id).padStart(3, '0')}`,
    name: $('name').value.trim(),
    nameEn: $('nameEn').value.trim(),
    description: $('description').value.trim(),
    descriptionEn: $('descriptionEn').value.trim(),
    price: Number($('price').value),
    oldPrice: Number($('oldPrice').value) || 0,
    category: $('category').value.trim(),
    image: $('image').value.trim(),
    mediaType: $('mediaType').value,
    featured: $('featured').checked,
    available: $('available').checked
  };

  if (old) {
    products = products.map(p => p.id === id ? product : p);
  } else {
    products.push(product);
  }

  save();
  closeForm();
});

$('exportBtn').addEventListener('click', () => {
  const blob = new Blob(
    [JSON.stringify({ products }, null, 2)],
    { type: 'application/json' }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sesame-chicken-products.json';
  link.click();
  URL.revokeObjectURL(url);
});

$('resetBtn').addEventListener('click', () => {
  if (confirm('سيتم استعادة المنتجات الأصلية وفقد التعديلات المحلية. هل تريد المتابعة؟')) {
    products = structuredClone(originalData.products);
    localStorage.removeItem(STORAGE_KEY);
    render();
  }
});

render();
