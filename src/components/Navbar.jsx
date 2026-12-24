import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const count = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );

  return (
    <header className="sticky top-0 z-20 border-b border-gray-300 bg-white">
      <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-end px-4">
        <div className="flex flex-wrap items-center justify-end gap-4 text-sm">
          <NavLink to="/" end className="text-gray-600 hover:text-black">
            Shop
          </NavLink>
          <NavLink to="/orders" className="text-gray-600 hover:text-black">
            Orders
          </NavLink>
          <NavLink to="/todos" className="text-gray-600 hover:text-black">
            Todos
          </NavLink>
          <NavLink to="/cart" className="text-black">
            Cart{" "}
            <span className="ml-1 inline-grid min-w-5 place-items-center rounded-full bg-gray-200 px-1 text-xs">
              {count}
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
