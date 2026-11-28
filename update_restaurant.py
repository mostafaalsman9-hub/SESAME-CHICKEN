import json
from pathlib import Path

root = Path.home() / "STATIC-CMS"

# تحديث أكواد الوجبات
products_file = root / "website/data/products.json"
data = json.loads(products_file.read_text(encoding="utf-8"))

for product in data["products"]:
    product["code"] = f"SC-{product['id']:03d}"

data["products"][0]["name"] = "برجر سيسم الخاص"
data["products"][0]["nameEn"] = "Sesame Signature Burger"

products_file.write_text(
    json.dumps(data, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8"
)

# تحديث اسم المطعم وحقول التوصيل
html_file = root / "website/index.html"
html = html_file.read_text(encoding="utf-8")

html = html.replace(
    "<title>NOIR | تجربة طعام استثنائية</title>",
    "<title>Sesame Chicken | طعم يستحق التجربة</title>"
)

html = html.replace(
    '<a href="#" class="logo">N<span>O</span>IR.</a>',
    '<a href="#" class="logo">Sesame <span>Chicken</span></a>'
)

html = html.replace(
    "© 2026 NOIR. All rights reserved.",
    "© 2026 Sesame Chicken. All rights reserved."
)

old = '<textarea id="orderNotes" placeholder="ملاحظات إضافية..."></textarea>'

new = '''<div class="delivery-fields">
        <label for="customerAddress">📍 عنوان التوصيل</label>
        <input id="customerAddress" type="text" placeholder="اكتب عنوانك بالتفصيل...">

        <label for="customerLocation">🗺️ رابط اللوكيشن</label>
        <input id="customerLocation" type="url" placeholder="ضع رابط موقعك من خرائط Google...">

        <label for="orderNotes">📝 ملاحظات إضافية</label>
        <textarea id="orderNotes" placeholder="أي تفاصيل إضافية للطلب..."></textarea>
      </div>'''

if old not in html:
    raise SystemExit("خطأ: لم أجد خانة الملاحظات في HTML. أوقفت التعديل.")

html = html.replace(old, new)
html_file.write_text(html, encoding="utf-8")

# تحديث رسالة واتساب
js_file = root / "website/js/app.js"
js = js_file.read_text(encoding="utf-8")

start = js.find("function checkout() {")
end = js.find("\nfunction changeLanguage()", start)

if start == -1 or end == -1:
    raise SystemExit("خطأ: لم أجد دالة checkout.")

checkout = r'''function checkout() {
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
'''

js = js[:start] + checkout + js[end:]
js_file.write_text(js, encoding="utf-8")

print("تم تحديث المشروع بنجاح!")
