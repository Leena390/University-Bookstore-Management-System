-- ============================================
-- ShopNow University Bookstore - Schema
-- ============================================

-- 1. إنشاء الجداول
CREATE TABLE category (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE product (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  category_id INTEGER REFERENCES category(id),
  image_url TEXT
);

CREATE TABLE customers (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id UUID REFERENCES customers(id),
  total_amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES product(id),
  quantity INTEGER NOT NULL,
  price_at_purchase DECIMAL(10,2) NOT NULL
);

-- ============================================
-- 2. إدخال بيانات تجريبية (Sample Data)
-- ============================================
INSERT INTO category (name) VALUES
  ('Computers'), ('Phones'), ('Accessories'), ('Books'), ('Fashion');

INSERT INTO product (name, description, price, stock, category_id, image_url) VALUES
  ('Dell XPS 13 Laptop', '13-inch ultrabook, 16GB RAM, 512GB SSD', 4500.00, 10, 1, 'https://placehold.co/300x200?text=Laptop'),
  ('MacBook Air M2', 'Apple M2 chip, 8GB RAM, 256GB SSD', 4200.00, 8, 1, 'https://placehold.co/300x200?text=MacBook'),
  ('iPhone 14', '6.1-inch OLED, A15 Bionic, 128GB', 3200.00, 15, 2, 'https://placehold.co/300x200?text=iPhone'),
  ('Samsung Galaxy S23', '6.1-inch AMOLED, Snapdragon 8 Gen 2', 2900.00, 12, 2, 'https://placehold.co/300x200?text=Samsung'),
  ('Sony WH-1000XM5', 'Noise-cancelling over-ear headphones', 1200.00, 20, 3, 'https://placehold.co/300x200?text=Headphones'),
  ('Logitech MX Master 3', 'Wireless productivity mouse', 350.00, 30, 3, 'https://placehold.co/300x200?text=Mouse'),
  ('Introduction to Algorithms', 'CLRS 4th Edition textbook', 250.00, 25, 4, 'https://placehold.co/300x200?text=Book'),
  ('Database Systems', 'Database design and implementation', 180.00, 18, 4, 'https://placehold.co/300x200?text=DB+Book'),
  ('University Hoodie', 'Official branded hoodie', 150.00, 40, 5, 'https://placehold.co/300x200?text=Hoodie');

-- ============================================
-- 3. تفعيل الحماية (RLS Policies)
-- ============================================
ALTER TABLE category ENABLE ROW LEVEL SECURITY;
ALTER TABLE product ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read categories" ON category FOR SELECT USING (true);
CREATE POLICY "Public read products" ON product FOR SELECT USING (true);

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own profile" ON customers FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users insert own profile" ON customers FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users update own profile" ON customers FOR UPDATE USING (auth.uid() = id);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own orders" ON orders FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Users insert own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = customer_id);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own order items" ON order_items FOR SELECT
  USING (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.customer_id = auth.uid()));
CREATE POLICY "Users insert own order items" ON order_items FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.customer_id = auth.uid()));