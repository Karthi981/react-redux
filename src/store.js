import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./features/products/productsSlice";

import cartReducer from "./features/cart/cartSlice";
import ordersReducer from "./features/orders/ordersSlice";

import addressesReducer from "./features/addresses/addressesSlice";

const loadState = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    
    return value ? JSON.parse(value) : fallback;
  }
   catch {
    return fallback;
  }
};

export const store = configureStore({
  
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    orders: ordersReducer,
    addresses: addressesReducer
  },
  
  preloadedState: {
    cart: { items: loadState("ecommerce_cart", []) },
    orders: { items: loadState("ecommerce_orders", []) },
    addresses: { items: loadState("ecommerce_addresses", []) }
  }
});

store.subscribe(() => {
  
    const state = store.getState();
  
  localStorage.setItem("ecommerce_cart", JSON.stringify(state.cart.items));
  
  localStorage.setItem("ecommerce_orders", JSON.stringify(state.orders.items));
  
  localStorage.setItem("ecommerce_addresses", JSON.stringify(state.addresses.items));
});
