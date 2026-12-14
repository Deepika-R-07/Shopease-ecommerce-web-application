import { Link } from "react-router-dom";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const fallback = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85";

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  const image = product.image || fallback;
  return (
    <article className="product-card">
      <Link to={`/product/${product._id}`} className="product-image-wrap">
        <img src={image} alt={product.name} loading="lazy" onError={e => {e.currentTarget.src = fallback;}}/>
        <span className="product-tag">{index % 3 === 0 ? "POPULAR PICK" : "JUST FOR YOU"}</span>
        <span className="quick-view"><ArrowUpRight size={17}/></span>
      </Link>
      <div className="product-card-info">
        <div className="product-category">{product.category || "Everyday essentials"}</div>
        <Link to={`/product/${product._id}`} className="product-title">{product.name}</Link>
        <div className="product-card-bottom">
          <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
          <button className="add-mini" onClick={() => addToCart(product)} disabled={Number(product.stock) <= 0} aria-label={`Add ${product.name} to cart`}>
            <ShoppingBag size={16}/> Add
          </button>
        </div>
      </div>
    </article>
  );
}