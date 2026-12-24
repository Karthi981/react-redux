import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  const categories = useMemo(
    () => [...new Set(items.map((item) => item.category))],
    [items],
  );
  const filtered = useMemo(() => {
    let result = items.filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "all" || item.category === category),
    );
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [items, search, category, sort]);

  return (
    <main className="mx-auto min-h-[calc(100vh-120px)] max-w-6xl px-4 pb-12 pt-8">
      <section className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="text-3xl text-gray-800">products</h2>
        </div>
        <span className="text-sm text-gray-500">{items.length} products</span>
      </section>

      <div className="mb-5 flex flex-wrap gap-2.5">
        <div className="h-11 min-w-52 flex-1 rounded border border-gray-300 bg-white px-2.5">
          <input
            className="h-10 w-full outline-none"
            aria-label="Search products"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="flex h-11 items-center rounded border border-gray-300 bg-white px-2">
          <select
            className="border-0 bg-white outline-none"
            aria-label="Filter by category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <select
          className="h-11 min-w-44 rounded border border-gray-300 bg-white px-2 outline-none"
          aria-label="Sort products"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      {status === "loading" && (
        <div className="py-14 text-center text-gray-600">
          <div
            className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-700"
            role="status"
          />
          <p>Loading products...</p>
        </div>
      )}
      {status === "failed" && (
        <div className="border border-red-300 bg-red-50 p-3 text-red-700">
          {error}
          <button
            className="ml-3 border border-red-600 px-2 py-1 text-sm"
            onClick={() => dispatch(fetchProducts())}
          >
            Try again
          </button>
        </div>
      )}
      {status === "succeeded" &&
        (filtered.length ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="border border-gray-300 bg-white p-11 text-center text-gray-600">
            <h3 className="text-xl text-gray-800">No products found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        ))}
    </main>
  );
}
