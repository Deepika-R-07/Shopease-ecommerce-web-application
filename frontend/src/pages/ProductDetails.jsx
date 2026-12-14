import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { apiRequest } from "../api";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setProduct(null); setError("");
    apiRequest(`/products/${id}`).then(setProduct).catch(err => setError(err.message));
  }, [id]);

  if (error) return <main className="page-shell container"><div className="empty-state"><h2>We couldn't find that product</h2><p>{error}</p><Link to="/" className="btn btn-dark">Back to shop</Link></div></main>;
  if (!product) return <main className="page-shell container"><div className="loading-state"><span className="loader"/><p>Loading product...</p></div></main>;

  return <main className="page-shell container">
    <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to shopping</Link>
    <div className="detail-layout">
      <div className="detail-image"><img src={product.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85"} alt={product.name}/></div>
      <div className="detail-copy"><div className="eyebrow">{product.category || "SHOP THE COLLECTION"}</div><h1>{product.name}</h1><div className="detail-price">₹{Number(product.price).toLocaleString("en-IN")}</div><p className="detail-description">{product.description}</p>
        <div className="stock-line"><span className={product.stock > 0 ? "stock-dot" : "stock-dot out"}/>{product.stock > 0 ? `${product.stock} available` : "Currently unavailable"}</div>
        <div className="quantity-row"><span>Quantity</span><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity-1))}>−</button><span>{quantity}</span><button onClick={() => setQuantity(Math.min(Number(product.stock) || 1, quantity+1))}>+</button></div></div>
        <button className="btn btn-dark btn-full detail-add" disabled={product.stock <= 0} onClick={() => {addToCart(product, quantity);setAdded(true);setTimeout(()=>setAdded(false),1800);}}><ShoppingBag size={18}/>{added ? "Added to your bag!" : "Add to bag"}</button>
        <div className="detail-promises"><div><Truck/><span>Convenient delivery</span></div><div><ShieldCheck/><span>Secure checkout</span></div></div>
      </div>
    </div>
  </main>;
}