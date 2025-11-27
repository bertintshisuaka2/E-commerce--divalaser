# E-Commerce Shopping Platform User Guide

## Overview

**Purpose:** Shop for products across multiple categories including electronics, clothing, home goods, and sports equipment with secure checkout and order tracking.

**Access:** Public browsing available. Login required for cart, checkout, and order history.

---

## Powered by Manus

This e-commerce platform is built with cutting-edge web technologies for optimal performance and user experience.

**Technology Stack:**
- **Frontend:** React 19 with TypeScript for type-safe, modern UI development
- **Styling:** Tailwind CSS 4 with shadcn/ui components for beautiful, responsive design
- **Backend:** Express 4 with tRPC 11 for end-to-end type-safe API communication
- **Database:** MySQL with Drizzle ORM for reliable data management
- **Authentication:** Manus OAuth for secure user authentication
- **Deployment:** Auto-scaling infrastructure with global CDN for fast worldwide access

This modern stack ensures blazing-fast page loads, seamless shopping experience, and enterprise-grade security for your transactions.

---

## Using Your Website

### Browse and Shop

Start by exploring products on the home page or click "Products" in the navigation to see the full catalog. Use the search bar to find specific items or filter by category using the dropdown menu. Each product card displays an image, name, price, and stock availability. Click "View Details" on any product to see the full description and add items to your cart.

### Shopping Cart and Checkout

After adding products, click the shopping cart icon in the header to review your items. Adjust quantities using the plus and minus buttons or remove items you no longer want. When ready, click "Proceed to Checkout" and fill in your shipping information including name, email, address, city, postal code, and country. Review your order summary and click "Place Order" to complete your purchase.

### Track Your Orders

After signing in, access "My Orders" from the user menu in the header. View all your past orders with their status (pending, processing, shipped, delivered, or cancelled). Click "View Details" on any order to see the complete order information including items purchased, quantities, prices, and shipping address.

---

## Managing Your Website

### Admin Dashboard

If you have admin access, click "Admin Dashboard" from the user menu. The dashboard displays key metrics including total revenue, total orders, product count, and pending orders that need attention.

### Product Management

Navigate to "Products" in the admin sidebar to manage your catalog. Click "Add Product" to create new listings by entering the product name, slug (URL-friendly identifier), description, price, stock quantity, category, and image URL. Mark products as "Featured" to display them on the home page. Edit existing products by clicking the pencil icon or delete products using the trash icon.

### Order Management

Access "Orders" in the admin sidebar to view all customer orders. Update order status by selecting from the dropdown menu (pending, processing, shipped, delivered, or cancelled). Customers receive automatic updates when order status changes.

### Database Management

Open the Database panel in the Management UI to view and edit data directly. Use the table view to browse products, categories, orders, and users. The connection details are available in the bottom-left settings if you need to connect external database tools (remember to enable SSL).

### Settings and Configuration

Access Settings in the Management UI to customize your store. Update the website name and logo under General settings. Configure custom domains under the Domains section. Manage environment variables and API keys in the Secrets panel.

---

## Next Steps

Talk to Manus AI anytime to request changes or add features. The platform is ready for you to start selling—simply add your products through the admin dashboard and share your store URL with customers.

**Production Readiness:** The application uses test Stripe keys for payment processing. Update `STRIPE_SECRET_KEY` and `VITE_STRIPE_PUBLISHABLE_KEY` in Settings → Secrets with your production keys from the Stripe Dashboard before accepting real payments.
