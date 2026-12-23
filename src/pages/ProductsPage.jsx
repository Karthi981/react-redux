import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";
import { Search, SlidersHorizontal } from "lucide-react";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  const categories = useMemo(() => [...new Set(items.map((item) => item.category))], [items]);
  const filtered = useMemo(() => {
    let result = items.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || item.category === category)
    );
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [items, search, category, sort]);

  return (
    <main className="container page-shell">
      <section className="hero-section">
        <div>
          <span className="eyebrow">CURATED FOR EVERYDAY</span>
          <h1>Find your next<br /><span>favorite thing.</span></h1>
          <p>Thoughtful picks, simple shopping, delivered to your door.</p>
        </div>
        <div className="hero-art"><div className="hero-circle">S</div><span className="hero-spark">✳</span></div>
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">THE COLLECTION</span>
          <h2 className="section-title">Explore products</h2>
        </div>
        <span className="muted-text">{items.length} products</span>
      </section>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input aria-label="Search products" placeholder="Search products..." value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <div className="filter-control"><SlidersHorizontal size={16} />
          <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <select className="sort-select" aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      {status === "loading" && <div className="state-message"><div className="spinner-border" role="status" /><p>Loading products...</p></div>}
      {status === "failed" && <div className="alert alert-danger">{error}<button className="btn btn-sm btn-outline-danger ms-3" onClick={() => dispatch(fetchProducts())}>Try again</button></div>}
      {status === "succeeded" && (
        filtered.length
          ? <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          : <div className="empty-state"><h3>No products found</h3><p>Try changing your search or filters.</p></div>
      )}
    </main>
  );
}
