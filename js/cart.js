// ==========================================
// js/cart.js - Cart Functions (Backup)
// ==========================================
// ملاحظة: الدوال الأساسية موجودة في app.js، 
// هذا الملف موجود فقط لاستيفاء هيكل المشروع.

function updateCartUI() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cart-count');
  if (el) el.textContent = count;
}