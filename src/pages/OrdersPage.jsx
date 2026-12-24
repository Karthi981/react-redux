import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import { formatDate, formatPrice } from "../utils/format";

export default function OrdersPage() {
  const orders = useSelector((state) => state.orders.items);

  return (
    <main className="mx-auto min-h-[calc(100vh-120px)] max-w-6xl px-4 pb-12 pt-8">
      {orders.length === 0 ? (
        <div className="border border-gray-300 bg-white p-12 text-center text-gray-600">
          <div className="mb-2 text-gray-600">
            <ClipboardList size={30} />
          </div>
          <h2 className="text-xl text-gray-800">No orders yet</h2>
          <p>Your completed orders will appear here.</p>
          <Link to="/" className="mt-3 inline-block rounded bg-black px-3 py-2 text-sm text-white">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <article className="border border-gray-300 bg-white p-5" key={order.id}>
              <div className="flex justify-between border-b border-gray-200 pb-3">
                <div>
                  <span className="block text-xs text-gray-500">ORDER ID</span>
                  <h3 className="text-sm">{order.id}</h3>
                </div>
                <span>Confirmed</span>
              </div>
              <div className="grid grid-cols-2 gap-3 py-4 md:grid-cols-4">
                <div>
                  <span className="text-xs text-gray-500">Customer</span>
                  <strong>{order.customerDetails.name}</strong>
                </div>
                <div>
                  <span>Order date</span>
                  <strong>{formatDate(order.orderDate)}</strong>
                </div>
                <div>
                  <span>Products</span>
                  <strong>
                    {order.products.reduce(
                      (sum, item) => sum + item.quantity,
                      0,
                    )}{" "}
                    items
                  </strong>
                </div>
                <div>
                  <span>Total amount</span>
                  <strong>{formatPrice(order.totalAmount)}</strong>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-2">
                {order.products.map((item) => (
                  <div className="flex items-center gap-3 py-1.5 text-xs" key={item.id}>
                    <img className="h-9 w-9 border border-gray-300 p-1 object-contain" src={item.image} alt={item.title} />
                    <span>
                      {item.title} × {item.quantity}
                    </span>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-2.5 text-xs text-gray-600">
                <span>
                  Deliver - Address {order.customerDetails.address},{" "}
                  {order.customerDetails.country}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
