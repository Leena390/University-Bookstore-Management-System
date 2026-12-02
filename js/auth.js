// ==========================================
// js/auth.js - Handle Registration & Login
// ==========================================

// 1. عملية إنشاء حساب جديد (Register)
document.getElementById('register-form')?.addEventListener('submit', async (e) => {
  e.preventDefault(); // منع إعادة تحميل الصفحة
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // إنشاء المستخدم في Supabase Auth
  const { data, error } = await supabaseClient.auth.signUp({ 
    email: email, 
    password: password 
  });
  
  if (error) {
    alert("Registration failed: " + error.message);
    return;
  }
  
  // إضافة بيانات المستخدم في جدول customers (مطلوب بسبب الـ RLS)
  if (data.user) {
    const { error: dbError } = await supabaseClient
      .from('customers')
      .insert([{ id: data.user.id, email: email }]);
      
    if (dbError) {
      console.error("Database error:", dbError.message);
      alert("Account created, but profile setup failed. Please contact support.");
      return;
    }
  }
  
  alert('Registration successful! Please login.');
  window.location.href = 'login.html';
});

// 2. عملية تسجيل الدخول (Login)
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  const { data, error } = await supabaseClient.auth.signInWithPassword({ 
    email: email, 
    password: password 
  });
  
  if (error) {
    alert("Login failed: " + error.message);
    return;
  }
  
  alert('Login successful!');
  window.location.href = 'index.html'; // التوجه للصفحة الرئيسية بعد الدخول
});