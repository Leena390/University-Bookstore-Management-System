// ==========================================
// js/cart.js - Cart Functions (Backup)
// ==========================================

function updateCartUI() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cart-count');
  if (el) el.textContent = count;
}