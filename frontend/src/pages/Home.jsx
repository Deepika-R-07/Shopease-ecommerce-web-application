import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, ShieldCheck, Truck, Headphones, RefreshCw, Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { apiRequest } from "../api";
import ProductCard from "../components/ProductCard";

const categories = [
  { name: "Electronics", caption: "Smart picks for every day", icon: "⌁", tone: "lavender" },
  { name: "Fashion", caption: "Find your everyday style", icon: "✳", tone: "peach" },
  { name: "Home", caption: "Make room for comfort", icon: "⌂", tone: "mint" },
  { name: "Accessories", caption: "The finishing touches", icon: "◇", tone: "yellow" },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [params] = useSearchParams();

  useEffect(() => {
    apiRequest("/products")
      .then(data => setProducts(data.products || []))
      .catch(err => setError(err.message || "We couldn't load products right now."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (params.get("focus") === "search") document.getElementById("product-search")?.focus();
  }, [params]);

  const categoryNames = useMemo(() => ["All", ...new Set(products.map(p => p.category).filter(Boolean))], [products]);
  const filtered = products.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category)
  );

  return (
    <>
      <section className="hero-section">
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow light"><span/> YOUR EVERYDAY, UPGRADED</div>
            <h1>Find your kind<br/>of <em>everything.</em></h1>
            <p>Good finds, feel-good prices, and little things that make every day better. Your next favourite is waiting.</p>
            <a href="#shop" className="btn btn-light">Explore the collection <ArrowRight size={18}/></a>
            <div className="hero-note"><span className="avatar-stack"><i>✦</i><i>♡</i><i>✓</i></span><span>Loved by shoppers who love a good find.</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-image-main"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&q=90" alt="Curated fashion and lifestyle collection"/></div>
            <div className="floating-note"><span className="floating-spark">✳</span><div><strong>Little things.</strong><small>Big everyday joy.</small></div></div>
            <div className="hero-stamp">THE<br/>GOOD<br/>STUFF <span>✦</span></div>
          </div>
        </div>
        <div className="hero-bottom-line container"><span>CURATED FOR YOUR EVERYDAY</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><Truck/><span><b>Easy delivery</b><small>Right to your doorstep</small></span></div>
          <div><ShieldCheck/><span><b>Secure shopping</b><small>Your details stay protected</small></span></div>
          <div><Headphones/><span><b>Here to help</b><small>Support when you need it</small></span></div>
          <div><RefreshCw/><span><b>Hassle-free returns</b><small>Shop with confidence</small></span></div>
        </div>
      </section>

      <section className="section container" id="categories">
        <div className="section-heading"><div><div className="eyebrow">A GOOD PLACE TO START</div><h2>Shop by <em>mood.</em></h2></div><p>Explore the little corners of ShopEase<br/>and find what feels like you.</p></div>
        <div className="category-grid">
          {categories.map(cat => <button key={cat.name} className={`category-tile ${cat.tone}`} onClick={() => {setCategory(categoryNames.includes(cat.name) ? cat.name : "All"); document.getElementById("shop")?.scrollIntoView({behavior:"smooth"});}}>
            <span className="category-symbol">{cat.icon}</span><span className="category-label">{cat.name}</span><small>{cat.caption}</small><ArrowUpRight className="category-arrow"/>
          </button>)}
        </div>
      </section>

      <section className="section products-section container" id="shop">
        <div className="section-heading products-heading"><div><div className="eyebrow">THE GOOD STUFF</div><h2>Picked for <em>you.</em></h2></div><span className="result-count">{products.length} {products.length === 1 ? "find" : "finds"} to explore</span></div>
        <div className="shop-toolbar">
          <div className="filter-pills">{categoryNames.map(name => <button key={name} className={category === name ? "filter-pill active" : "filter-pill"} onClick={() => setCategory(name)}>{name}</button>)}</div>
          <label className="search-field"><Search size={17}/><input id="product-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search the collection..."/></label>
        </div>
        {loading ? <div className="loading-state"><span className="loader"/><p>Finding the good stuff...</p></div> :
          error ? <div className="empty-state"><h3>Something went wrong</h3><p>{error}</p><button className="btn btn-dark" onClick={() => location.reload()}>Try again</button></div> :
          filtered.length ? <div className="product-grid">{filtered.map((product, i) => <ProductCard key={product._id} product={product} index={i}/>)}</div> :
          <div className="empty-state"><span>⌕</span><h3>No finds just yet</h3><p>Try a different search or category.</p><button className="btn btn-outline" onClick={() => {setSearch("");setCategory("All");}}>Clear filters</button></div>}
      </section>

      <section className="editorial-band">
        <div className="container editorial-content"><div><div className="eyebrow light">A LITTLE MORE YOU</div><h2>Make everyday<br/><em>feel special.</em></h2><p>Thoughtful picks for the moments that make up your day.</p><a href="#shop" className="btn btn-light">Find your favourite <ArrowRight size={18}/></a></div><div className="editorial-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85" alt="Lifestyle collection"/></div></div>
      </section>
    </>
  );
}