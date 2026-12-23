# ShopEase — React + Redux Toolkit E-Commerce Assignment

A client-side e-commerce assignment implementation using React, React Router, Redux Toolkit, JavaScript, Bootstrap, and custom CSS.

## Features

- Product listing from Fake Store API with loading, error, and retry states
- Search by product title, category filtering, and price sorting
- Add-to-cart with duplicate product quantity increment
- Cart page with quantity controls, remove action, subtotals, and grand total
- Checkout form with inline validation
- Order creation with customer details, product snapshot, total, and order date
- Cart clearing after successful order placement
- Order history
- Add, edit, and delete saved delivery addresses
- Reuse saved address during checkout
- Cart, orders, and addresses persisted in localStorage

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    CheckoutForm.jsx
    Navbar.jsx
    ProductCard.jsx
  features/
    addresses/addressesSlice.js
    cart/cartSlice.js
    orders/ordersSlice.js
    products/productsSlice.js
  pages/
    AddressesPage.jsx
    CartPage.jsx
    OrdersPage.jsx
    ProductsPage.jsx
  utils/
    format.js
  App.jsx
  main.jsx
  store.js
  styles.css
```

## Notes

- Products are fetched from `https://fakestoreapi.com/products`.
- Cart, order history, and saved addresses are stored in browser localStorage.
- Orders are client-side assignment records; no payment gateway or backend API is connected.
- The 10-digit phone validation follows the assignment specification.
- For production use, order creation, customer data, pricing, and inventory must be validated and persisted by a trusted backend.
