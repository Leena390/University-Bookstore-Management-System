# University-Bookstore-Management-System
# ShopNow — University Bookstore & Electronics Store

## Students
- Name: [Leena Eyad] — ID: [202310873]
- Name: [Enas Mohsen] — ID: [202310696]
- Name: [Heba Suliman] — ID: [202211446]

## Project Description
A database-driven e-commerce web application for university students, built with HTML/CSS/JS and Supabase.

## Features
- Product listing from Supabase with category filter, search, and price sort
- Product detail pages
- User registration and login (Supabase Auth)
- Shopping cart persisted in localStorage
- Checkout that saves orders and order items to Supabase
- Analytics dashboard (total products, orders, sales)
- Row Level Security policies protecting customer data

## Technologies
HTML5, CSS3, JavaScript, Supabase (PostgreSQL, Auth, REST API), GitHub Pages.

## Database Structure
Tables: `category`, `product`, `customers`, `orders`, `order_items`.
See `database/database.sql` and `docs/ERD.png`.

## Running Locally
1. Create a Supabase project and run `database/database.sql`.
2. Enable RLS and apply policies (see `database/security.sql`).
3. Copy your Project URL and anon key into `js/app.js`.
4. Serve with `python3 -m http.server 8000`.

## Links
- Repository: https://github.com/YOURNAME/shopnow-university-bookstore
- Live site: https://YOURNAME.github.io/shopnow-university-bookstore/