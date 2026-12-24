import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

import { formatPrice } from "../utils/format";
import CheckoutForm from "../components/CheckoutForm";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <main className="mx-auto min-h-[calc(100vh-120px)] max-w-6xl px-4 pb-12 pt-8">
      <Link to="/" className="mb-5 inline-flex items-center gap-1 text-sm text-gray-600">
        <ArrowLeft size={16} /> Home
      </Link>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h1 className="text-3xl text-gray-800">cart</h1>
        </div>
        <span className="text-sm text-gray-500">
          {items.reduce((sum, item) => sum + item.quantity, 0)} items
        </span>
      </div>
      {orderPlaced && (
        <div className="mb-4 border border-green-300 bg-green-50 p-3 text-green-800">
          Your order has been placed successfully.{" "}
          <Link to="/orders">View order history</Link>.
        </div>
      )}
      {items.length === 0 ? (
        <div className="border border-gray-300 bg-white p-16 text-center text-gray-600">
          <div className="mb-2 text-gray-600">
            <ShoppingBag size={30} />
          </div>
          <h2 className="text-xl text-gray-800">Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="mt-3 inline-block rounded bg-black px-3 py-2 text-sm text-white">
            Explore products
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
          <section className="overflow-x-auto border border-gray-300 bg-white px-4">
            <div className="grid min-w-[650px] grid-cols-[minmax(230px,1fr)_100px_125px_110px] gap-2.5 border-b border-gray-300 py-3.5 text-xs text-gray-500">
              <span>PRODUCT</span>
              <span>PRICE</span>
              <span>QUANTITY</span>
              <span>SUBTOTAL</span>
            </div>
            {items.map((item) => (
              <div className="grid min-w-[650px] grid-cols-[minmax(230px,1fr)_100px_125px_110px] items-center gap-2.5 border-b border-gray-200 py-4 text-xs" key={item.id}>
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-16 w-16 flex-none border border-gray-300 p-1">
                    <img className="h-full w-full object-contain" src={item.image} alt={item.title} />
                  </div>
                  <div>
                    <h3 className="mb-1 text-xs">{item.title}</h3>
                    <span className="text-xs text-gray-500">{item.category}</span>
                    <button
                      className="flex items-center gap-1 border-0 bg-transparent px-0 pt-1 text-xs text-gray-500"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
                <span className="text-gray-600">{formatPrice(item.price)}</span>
                <div className="flex items-center gap-2">
                  <button
                    className="grid h-6 w-6 place-items-center border border-gray-400 bg-white"
                    aria-label={`Decrease ${item.title} quantity`}
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                  >
                    <Minus size={13} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    aria-label={`Increase ${item.title} quantity`}
                    onClick={() => dispatch(increaseQuantity(item.id))}
                  >
                    <Plus size={13} />
                  </button>
                </div>
                <strong>
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </div>
            ))}
          </section>

          <aside className="border border-gray-300 bg-white p-5 lg:sticky lg:top-20">
            <span className="mb-1 block text-xs text-gray-500">SUMMARY</span>
            <h2 className="mb-4 text-xl">Order total</h2>
            <div className="my-3 flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="my-3 flex justify-between text-sm text-gray-600">
              <span>Delivery</span>
              <span>Free</span>
            </div>
            <div className="my-3 flex justify-between border-t border-gray-300 pt-3.5 font-bold">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button
              className="mt-3 w-full rounded bg-black px-3 py-2 text-sm text-white"
              onClick={() => {
                setOrderPlaced(false);
                setCheckoutOpen(true);
              }}
            >
              Proceed to checkout
            </button>
            <p className="mt-2.5 text-center text-xs text-gray-500">
              Your order details will be saved in this browser.
            </p>
          </aside>
        </div>
      )}
      {checkoutOpen && (
        <CheckoutForm
          onClose={() => setCheckoutOpen(false)}
          onSuccess={() => {
            setCheckoutOpen(false);
            setOrderPlaced(true);
          }}
        />
      )}
    </main>
  );
}
