var e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r,i=e((()=>{n=[{id:1,name:`برجر سيسم الخاص`,nameEn:`Sesame Signature Burger`,description:`لحم بقري فاخر، جبنة شيدر وصوص المطعم الخاص.`,descriptionEn:`Premium beef, cheddar cheese and our signature sauce.`,price:220,oldPrice:280,category:`burgers`,image:`https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800`,mediaType:`image`,featured:!0,available:!0,code:`SC-001`},{id:2,name:`بيتزا إيطالية`,nameEn:`Italian Pizza`,description:`عجينة إيطالية طازجة مع جبن الموزاريلا.`,descriptionEn:`Fresh Italian dough with mozzarella cheese.`,price:190,oldPrice:0,category:`pizza`,image:`https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800`,mediaType:`image`,featured:!0,available:!0,code:`SC-002`},{id:3,name:`برجر دبل تشيز`,nameEn:`Double Cheese Burger`,description:`قطعتان من اللحم مع طبقات الجبن الذائبة.`,descriptionEn:`Two beef patties with melted cheese.`,price:250,oldPrice:0,category:`burgers`,image:`https://images.unsplash.com/photo-1550547660-d9450f859349?w=800`,mediaType:`image`,featured:!1,available:!0,code:`SC-003`},{id:4,name:`باستا ألفريدو`,nameEn:`Alfredo Pasta`,description:`باستا كريمية بصوص الألفريدو الغني.`,descriptionEn:`Creamy pasta with rich Alfredo sauce.`,price:175,oldPrice:210,category:`pasta`,image:`https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800`,mediaType:`image`,featured:!1,available:!0,code:`SC-004`},{id:5,name:`بطاطس كرسبي`,nameEn:`Crispy Fries`,description:`بطاطس ذهبية مع التوابل الخاصة.`,descriptionEn:`Golden fries with our special seasoning.`,price:65,oldPrice:0,category:`sides`,image:`https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800`,mediaType:`image`,featured:!1,available:!0,code:`SC-005`},{id:6,name:`ميلك شيك شوكولاتة`,nameEn:`Chocolate Milkshake`,description:`ميلك شيك غني بالشوكولاتة.`,descriptionEn:`Rich and creamy chocolate milkshake.`,price:95,oldPrice:0,category:`drinks`,image:`https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800`,mediaType:`image`,featured:!1,available:!0,code:`SC-006`}],r={products:n}}));t((()=>{i();var e=e=>document.getElementById(e),t=`201026656385`,n=`ar`,a=`all`,o=r.products,s=JSON.parse(localStorage.getItem(`noir_cart`)||`[]`),c=[{id:`all`,ar:`الكل`,en:`All`},{id:`burgers`,ar:`برجر`,en:`Burgers`},{id:`pizza`,ar:`بيتزا`,en:`Pizza`},{id:`pasta`,ar:`باستا`,en:`Pasta`},{id:`sides`,ar:`إضافات`,en:`Sides`},{id:`drinks`,ar:`مشروبات`,en:`Drinks`}],l={ar:{home:`الرئيسية`,menu:`القائمة`,offers:`العروض`,eyebrow:`THE ART OF TASTE`,heroTitle:`مش مجرد أكل..<br>دي حكاية <span>طعم.</span>`,heroDescription:`اكتشف تجربة مختلفة، حيث يلتقي الإبداع بأجود المكونات.`,explore:`اكتشف القائمة ←`,special:`OUR SPECIALTIES`,featuredTitle:`اختياراتنا المميزة`,menuLabel:`DISCOVER OUR MENU`,menuTitle:`قائمة الطعام`,offerTitle:`لحظات تستحق الاحتفال`,offerDescription:`اكتشف عروضنا واستمتع بتجربة استثنائية.`,yourCart:`سلة مشترياتك`,total:`الإجمالي`,search:`ابحث عن وجبتك...`,add:`أضف للسلة`,unavailable:`غير متاح`,empty:`سلتك فارغة`,notes:`ملاحظات إضافية...`,checkout:`اطلب الآن عبر واتساب`,orderTitle:`طلب جديد من NOIR`,quantity:`الكمية`,discount:`خصم`},en:{home:`Home`,menu:`Menu`,offers:`Offers`,eyebrow:`THE ART OF TASTE`,heroTitle:`More than food..<br>It is a <span>story.</span>`,heroDescription:`Discover a unique experience where creativity meets premium ingredients.`,explore:`Explore Menu →`,special:`OUR SPECIALTIES`,featuredTitle:`Our Signature Dishes`,menuLabel:`DISCOVER OUR MENU`,menuTitle:`Our Menu`,offerTitle:`Moments Worth Celebrating`,offerDescription:`Discover our offers and enjoy an exceptional experience.`,yourCart:`Your Cart`,total:`Total`,search:`Search for your meal...`,add:`Add to cart`,unavailable:`Unavailable`,empty:`Your cart is empty`,notes:`Additional notes...`,checkout:`Order via WhatsApp`,orderTitle:`New Order from NOIR`,quantity:`Quantity`,discount:`OFF`}};function u(e){return l[n][e]||e}function d(e){return`${Number(e).toLocaleString(n===`ar`?`ar-EG`:`en-US`)} EGP`}function f(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function p(e){return n===`ar`?e.name:e.nameEn}function m(e){return n===`ar`?e.description:e.descriptionEn}function h(e){let t=f(e.image);return e.mediaType===`video`?`
      <video
        src="${t}"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-label="${f(p(e))}">
      </video>`:`<img src="${t}" alt="${f(p(e))}" loading="lazy">`}function g(e){let t=e.oldPrice>e.price?Math.round((1-e.price/e.oldPrice)*100):0;return`
    <article class="product-card">
      <div class="product-media">
        ${h(e)}
        ${t?`<span class="discount-badge">${t}% ${u(`discount`)}</span>`:``}
      </div>

      <div class="product-info">
        <h3>${f(p(e))}</h3>
        <p>${f(m(e))}</p>

        <div class="product-bottom">
          <div>
            <span class="price">${d(e.price)}</span>
            ${t?`<span class="old-price">${d(e.oldPrice)}</span>`:``}
          </div>

          <button
            class="add-btn"
            data-add="${e.id}"
            ${e.available?``:`disabled`}>
            ${e.available?u(`add`):u(`unavailable`)}
          </button>
        </div>
      </div>
    </article>`}function _(){let t=o.filter(e=>e.featured&&e.available);e(`featuredProducts`).innerHTML=t.map(e=>`
      <article class="featured-card">
        ${h(e)}
        <div class="featured-info">
          <h3>${f(p(e))}</h3>
          <p>${d(e.price)}</p>
        </div>
      </article>
    `).join(``)}function v(){e(`categories`).innerHTML=c.map(e=>`
    <button
      class="category-btn ${a===e.id?`active`:``}"
      data-category="${e.id}">
      ${n===`ar`?e.ar:e.en}
    </button>
  `).join(``)}function y(){let t=e(`searchInput`).value.trim().toLowerCase(),r=o.filter(e=>{let n=a===`all`||e.category===a,r=[e.name,e.nameEn,e.description,e.descriptionEn].some(e=>String(e||``).toLowerCase().includes(t));return n&&r&&e.available});e(`productsGrid`).innerHTML=r.length?r.map(g).join(``):`<p>${n===`ar`?`لا توجد منتجات مطابقة.`:`No matching products.`}</p>`}function b(){localStorage.setItem(`noir_cart`,JSON.stringify(s))}function x(t){let n=o.find(e=>e.id===Number(t));if(!n||!n.available)return;let r=s.find(e=>e.id===n.id);r?r.quantity++:s.push({id:n.id,quantity:1}),b(),C(),e(`cartOverlay`).classList.add(`open`)}function S(e,t){let n=s.find(t=>t.id===Number(e));n&&(n.quantity+=t,n.quantity<=0&&(s=s.filter(t=>t.id!==Number(e))),b(),C())}function C(){let t=s.reduce((e,t)=>e+t.quantity,0);e(`cartCount`).textContent=t;let n=s.map(e=>({...e,product:o.find(t=>t.id===e.id)})).filter(e=>e.product),r=n.reduce((e,t)=>e+t.product.price*t.quantity,0);e(`cartItems`).innerHTML=n.length?n.map(e=>`
      <div class="cart-item">
        <div>
          <strong>${f(p(e.product))}</strong>
          <p class="price">${d(e.product.price*e.quantity)}</p>
        </div>

        <div class="quantity-controls">
          <button data-change="${e.id}" data-amount="-1">−</button>
          <span>${e.quantity}</span>
          <button data-change="${e.id}" data-amount="1">+</button>
        </div>
      </div>
    `).join(``):`<p>${u(`empty`)}</p>`,e(`cartTotal`).textContent=d(r)}function w(){let n=s.map(e=>({...e,product:o.find(t=>t.id===e.id)})).filter(e=>e.product&&e.product.available);if(!n.length){alert(u(`empty`));return}let r=n.reduce((e,t)=>e+t.product.price*t.quantity,0),i=e(`customerAddress`).value.trim(),a=e(`customerLocation`).value.trim(),c=e(`orderNotes`).value.trim(),l=[`🍗 *SESAME CHICKEN*`,`━━━━━━━━━━━━━━━━━━`,`❤️ أهلاً بيكم! عندي طلب جديد`,``,`🛒 *تفاصيل الطلب:*`,``,...n.map(e=>{let t=e.product;return[`🍽️ ${p(t)}`,`🔖 كود الوجبة: ${t.code||`بدون كود`}`,`🔢 الكمية: ${e.quantity}`,`💵 سعر الوحدة: ${d(t.price)}`,`💰 الإجمالي: ${d(t.price*e.quantity)}`].join(`
`)}).flatMap(e=>[e,``]),`━━━━━━━━━━━━━━━━━━`,`💰 *الإجمالي النهائي: ${d(r)}*`,``,`📍 *بيانات التوصيل:*`,`🏠 العنوان: ${i||`لم يتم تحديد العنوان`}`,`🗺️ اللوكيشن: ${a||`لم يتم إرسال اللوكيشن`}`,``,`📝 ملاحظات: ${c||`لا توجد`}`,``,`🙏 شكراً لاختياركم Sesame Chicken!`,`نتمنى لكم وجبة لذيذة ❤️`];window.open(`https://wa.me/${t}?text=${encodeURIComponent(l.join(`
`))}`,`_blank`)}function T(){n=n===`ar`?`en`:`ar`,document.documentElement.lang=n,document.documentElement.dir=n===`ar`?`rtl`:`ltr`,e(`languageBtn`).textContent=n===`ar`?`EN`:`عربي`,e(`searchInput`).placeholder=u(`search`),e(`orderNotes`).placeholder=u(`notes`),document.querySelectorAll(`[data-i18n]`).forEach(e=>{let t=e.dataset.i18n;e.innerHTML=u(t)}),E()}function E(){_(),v(),y(),C()}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-add]`),n=e.target.closest(`[data-change]`),r=e.target.closest(`[data-category]`);t&&x(t.dataset.add),n&&S(n.dataset.change,Number(n.dataset.amount)),r&&(a=r.dataset.category,v(),y())}),e(`languageBtn`).addEventListener(`click`,T),e(`cartBtn`).addEventListener(`click`,()=>{e(`cartOverlay`).classList.add(`open`)}),e(`closeCart`).addEventListener(`click`,()=>{e(`cartOverlay`).classList.remove(`open`)}),e(`cartOverlay`).addEventListener(`click`,t=>{t.target===e(`cartOverlay`)&&e(`cartOverlay`).classList.remove(`open`)}),e(`searchInput`).addEventListener(`input`,y),e(`checkoutBtn`).addEventListener(`click`,w),E()}))();