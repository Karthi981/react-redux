import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { formatPrice } from "../utils/format";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const quantity = useSelector(
    (state) =>
      state.cart.items.find((item) => item.id === product.id)?.quantity || 0,
  );

  return (
    <article className="overflow-hidden border border-gray-300 bg-white">
      <div className="grid h-52 place-items-center border-b border-gray-200 p-5">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-44 max-w-full object-contain"
        />
      </div>
      <div className="p-3.5">
        <span className="text-xs text-gray-500">{product.category}</span>
        <h3 title={product.title} className="my-2 h-10 text-sm leading-5 text-black">{product.title}</h3>
        <div className="flex items-center justify-between gap-2">
          <strong>{formatPrice(product.price)}</strong>
          <button
            className="rounded bg-black px-3 py-1.5 text-xs text-white hover:bg-gray-800"
            onClick={() => dispatch(addToCart(product))}
          >
            {quantity ? `Add cart (${quantity})` : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
