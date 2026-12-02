// ==========================================
// js/checkout.js - Process Orders
// ==========================================

async function processCheckout() {
  // 1. التأكد من أن المستخدم مسجل دخول
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  
  if (authError || !user) {
    alert('Please login first to checkout.');
    window.location.href = 'login.html';
    return;
  }

  // 2. جلب السلة من التخزين المحلي
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    alert('Your cart is empty.');
    return;
  }

  // حساب المجموع الكلي
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  try {
    // 3. إنشاء الطلب في جدول orders
    const { data: order, error: orderError } = await supabaseClient
      .from('orders')
      .insert([{ 
        customer_id: user.id, // مطلوب جداً بسبب الـ RLS
        total_amount: total 
      }])
      .select()
      .single();

    if (orderError) throw orderError;

    // 4. إنشاء تفاصيل الطلب في جدول order_items
    const orderItems = cart.map(item => ({
      order_id: order.id,
      product_id: item.id,
      quantity: item.qty,
      price_at_purchase: item.price
    }));

    const { error: itemsError } = await supabaseClient
      .from('order_items')
      .insert(orderItems);

    if (itemsError) throw itemsError;

    // 5. نجاح العملية - مسح السلة وتوجيه المستخدم
    localStorage.removeItem('cart');
    alert('Order placed successfully! Thank you.');
    window.location.href = 'index.html';

  } catch (error) {
    console.error("Checkout error:", error.message);
    alert("An error occurred during checkout: " + error.message);
  }
}