import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { formatPrice } from "../utils/format";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const quantity = useSelector((state) =>
    state.cart.items.find((item) => item.id === product.id)?.quantity || 0
  );

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      <div className="product-info">
        <span className="category-label">{product.category}</span>
        <h3 title={product.title}>{product.title}</h3>
        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <button className="btn btn-dark btn-sm add-button" onClick={() => dispatch(addToCart(product))}>
            {quantity ? `Add again (${quantity})` : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
