import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { decreaseQuantity, increaseQuantity, removeFromCart } from "../features/cart/cartSlice";
import { formatPrice } from "../utils/format";
import CheckoutForm from "../components/CheckoutForm";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="container page-shell">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Continue shopping</Link>
      <div className="section-heading cart-heading">
        <div><span className="eyebrow">YOUR SELECTION</span><h1 className="section-title">Shopping cart</h1></div>
        <span className="muted-text">{items.reduce((sum, item) => sum + item.quantity, 0)} items</span>
      </div>
      {orderPlaced && <div className="alert alert-success">Your order has been placed successfully. <Link to="/orders">View order history</Link>.</div>}
      {items.length === 0 ? (
        <div className="empty-state cart-empty"><div className="empty-icon"><ShoppingBag size={30} /></div><h2>Your cart is empty</h2><p>Looks like you haven't added anything yet.</p><Link to="/" className="btn btn-dark mt-2">Explore products</Link></div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            <div className="cart-table-header"><span>PRODUCT</span><span>PRICE</span><span>QUANTITY</span><span>SUBTOTAL</span></div>
            {items.map((item) => (
              <div className="cart-row" key={item.id}>
                <div className="cart-product">
                  <div className="cart-thumb"><img src={item.image} alt={item.title} /></div>
                  <div><h3>{item.title}</h3><span className="category-label">{item.category}</span><button className="remove-link" onClick={() => dispatch(removeFromCart(item.id))}><Trash2 size={13} /> Remove</button></div>
                </div>
                <span className="cart-price">{formatPrice(item.price)}</span>
                <div className="quantity-control">
                  <button aria-label={`Decrease ${item.title} quantity`} onClick={() => dispatch(decreaseQuantity(item.id))}><Minus size={13} /></button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Increase ${item.title} quantity`} onClick={() => dispatch(increaseQuantity(item.id))}><Plus size={13} /></button>
                </div>
                <strong className="cart-subtotal">{formatPrice(item.price * item.quantity)}</strong>
              </div>
            ))}
          </section>
          <aside className="order-summary">
            <span className="eyebrow">SUMMARY</span><h2>Order total</h2>
            <div className="summary-line"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
            <div className="summary-line"><span>Delivery</span><span className="free-label">Free</span></div>
            <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
            <button className="btn btn-dark w-100 mt-3 checkout-button" onClick={() => { setOrderPlaced(false); setCheckoutOpen(true); }}>Proceed to checkout</button>
            <p className="secure-note">Your order details will be saved in this browser.</p>
          </aside>
        </div>
      )}
      {checkoutOpen && <CheckoutForm onClose={() => setCheckoutOpen(false)} onSuccess={() => { setCheckoutOpen(false); setOrderPlaced(true); }} />}
    </main>
  );
}
