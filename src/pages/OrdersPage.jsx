import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ClipboardList, Package } from "lucide-react";
import { formatDate, formatPrice } from "../utils/format";

export default function OrdersPage() {
  const orders = useSelector((state) => state.orders.items);

  return (
    <main className="container page-shell">
      <span className="eyebrow">YOUR PURCHASES</span>
      <div className="section-heading"><h1 className="section-title">Order history</h1><span className="muted-text">{orders.length} orders</span></div>
      {orders.length === 0 ? (
        <div className="empty-state"><div className="empty-icon"><ClipboardList size={30} /></div><h2>No orders yet</h2><p>Your completed orders will appear here.</p><Link to="/" className="btn btn-dark mt-2">Start shopping</Link></div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-top">
                <div><span className="eyebrow">ORDER ID</span><h3>{order.id}</h3></div>
                <span className="order-status">Placed</span>
              </div>
              <div className="order-meta">
                <div><span>Customer</span><strong>{order.customerDetails.name}</strong></div>
                <div><span>Order date</span><strong>{formatDate(order.orderDate)}</strong></div>
                <div><span>Products</span><strong>{order.products.reduce((sum, item) => sum + item.quantity, 0)} items</strong></div>
                <div><span>Total amount</span><strong>{formatPrice(order.totalAmount)}</strong></div>
              </div>
              <div className="order-products">
                {order.products.map((item) => <div className="order-product" key={item.id}><img src={item.image} alt={item.title} /><span>{item.title} × {item.quantity}</span><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}
              </div>
              <div className="delivery-details"><Package size={16} /><span>Delivering to {order.customerDetails.address}, {order.customerDetails.country}</span></div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
