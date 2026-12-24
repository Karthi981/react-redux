import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import ProductsPage from "./pages/ProductsPage";

import CartPage from "./pages/CartPage";

import OrdersPage from "./pages/OrdersPage";
import TodosPage from "./pages/TodosPage";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="*" element={<ProductsPage />} />
      </Routes>
    </>
  );
}
