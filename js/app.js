
const SUPABASE_URL = "https://cusyebqmjjunherjdsvt.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1c3llYnFtamp1bmhlcmpkc3Z0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMTU5NzAsImV4cCI6MjExMTc5MTk3MH0.TaJScDRy56kOO2vjFwbTwryfefP1Zro0aK1PwxHafCI";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ==========================================
// 2. دالة عرض المنتجات المميزة (الصفحة الرئيسية)
// ==========================================
async function loadFeaturedProducts() {
  const container = document.getElementById('featured-products');
  if (!container) return;

  const { data, error } = await supabaseClient.from('product').select('*').limit(4);
  if (error) return console.error(error);

  container.innerHTML = data.map(p => `
    <div class="product-card">
      <img src="${p.image_url || 'https://placehold.co/300x200'}" alt="${p.name}">
      <div class="product-info">
        <!-- هنا التعديل: تحويل العنوان إلى رابط -->
        <h3><a href="product-detail.html?id=${p.id}" style="color:inherit;text-decoration:none;">${p.name}</a></h3>
        <p class="price">AED ${p.price}</p>
        <button class="btn" onclick="addToCart(${p.id}, '${p.name}', ${p.price})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// ==========================================
// 3. دوال صفحة المنتجات (البحث، الفلترة، الترتيب)
// ==========================================
let allProducts = [];

async function loadAllProducts() {
  const container = document.getElementById('product-list');
  if (!container) return;

  const { data, error } = await supabaseClient.from('product').select('*, category(name)');
  if (error) return console.error(error);
  
  allProducts = data;
  renderProducts(allProducts);
}

function renderProducts(products) {
  const container = document.getElementById('product-list');
  if (!container) return;
  
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.image_url || 'https://placehold.co/300x200'}" alt="${p.name}">
      <div class="product-info">
        <small style="color:#64748b">${p.category?.name || 'Uncategorized'}</small>
        <!-- هنا التعديل: تحويل العنوان إلى رابط -->
        <h3><a href="product-detail.html?id=${p.id}" style="color:inherit;text-decoration:none;">${p.name}</a></h3>
        <p class="price">AED ${p.price}</p>
        <button class="btn" onclick="addToCart(${p.id}, '${p.name}', ${p.price})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// أحداث البحث والفلترة
document.getElementById('search-box')?.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = allProducts.filter(p => p.name.toLowerCase().includes(term));
  renderProducts(filtered);
});

document.getElementById('sort-select')?.addEventListener('change', (e) => {
  const val = e.target.value;
  let sorted = [...allProducts];
  if (val === 'low-high') sorted.sort((a, b) => a.price - b.price);
  if (val === 'high-low') sorted.sort((a, b) => b.price - a.price);
  renderProducts(sorted);
});

document.querySelectorAll('.category-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.category;
    if (cat === 'All') renderProducts(allProducts);
    else renderProducts(allProducts.filter(p => p.category?.name === cat));
  });
});

// ==========================================
// 4. دوال سلة المشتريات
// ==========================================
function addToCart(id, name, price) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, price, qty: 1 });
  
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} added to cart!`);
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cart-count');
  if (el) el.textContent = count;
}

// إجبار المنتجات على الاصطفاف بجانب بعضها
function forceGridLayout() {
  const productList = document.getElementById('product-list');
  const featured = document.getElementById('featured-products');
  
  if (productList) {
    productList.style.display = 'grid';
    productList.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
    productList.style.gap = '2rem';
    productList.style.width = '100%';
  }
  
  if (featured) {
    featured.style.display = 'grid';
    featured.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
    featured.style.gap = '2rem';
    featured.style.width = '100%';
  }
}

// ==========================================
// 5. التشغيل عند فتح الصفحة
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedProducts();
  loadAllProducts();
  updateCartCount();
  forceGridLayout(); // <--- أضف هذا السطر
});

