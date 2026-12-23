import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingBag, ShoppingCart, MapPin, ClipboardList } from "lucide-react";

export default function Navbar() {
  const count = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <header className="site-header">
      <nav className="container navbar navbar-expand-lg">
        <NavLink to="/" className="navbar-brand brand">
          <span className="brand-mark"><ShoppingBag size={19} /></span>
          ShopEase
        </NavLink>
        <div className="nav-links ms-auto">
          <NavLink to="/" end>Shop</NavLink>
          <NavLink to="/addresses"><MapPin size={16} /> Addresses</NavLink>
          <NavLink to="/orders"><ClipboardList size={16} /> Orders</NavLink>
          <NavLink to="/cart" className="cart-link">
            <ShoppingCart size={17} /> Cart <span className="cart-count">{count}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
