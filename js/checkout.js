// js/checkout.js

document.getElementById('checkout-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // 1. Check if user is logged in
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError || !user) {
    alert('Please login first to checkout.');
    window.location.href = 'login.html';
    return;
  }

  // 2. Get Cart Data
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    alert('Your cart is empty.');
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // 3. Get Form Data (Buyer Info)
  const fullName = document.getElementById('fullName').value;
  const phone = document.getElementById('phone').value;
  const city = document.getElementById('city').value;
  const address = document.getElementById('address').value;
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

  try {
    // 4. Create the Order in 'orders' table
    const { data: order, error: orderError } = await supabaseClient
      .from('orders')
      .insert([{ 
        customer_id: user.id,
        total_amount: total,
        shipping_address: address,  // New columns
        city: city,
        phone: phone,
        payment_method: paymentMethod
      }])
      .select()
      .single();

    if (orderError) throw orderError;

    // 5. Create the Order Items in 'order_items' table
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

    // 6. Success! Clear cart and redirect
    localStorage.removeItem('cart');
    alert(`Order placed successfully!\nPayment Method: ${paymentMethod}\nDelivery to: ${address}, ${city}`);
    window.location.href = 'index.html';

  } catch (error) {
    console.error("Checkout error:", error.message);
    alert("An error occurred during checkout: " + error.message);
  }
});