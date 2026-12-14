import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const shipping = subtotal >= 2000 || subtotal === 0 ? 0 : 99;

  if (!items.length) return <main className="page-shell container"><div className="empty-cart"><div className="empty-cart-icon"><ShoppingBag/></div><div className="eyebrow">YOUR BAG IS WAITING</div><h1>It's a little empty<br/>in <em>here.</em></h1><p>Find something that makes your day. Your next favourite is out there.</p><Link to="/" className="btn btn-dark">Explore the shop <ArrowRight size={18}/></Link></div></main>;

  return <main className="page-shell container">
    <div className="cart-heading"><div><div className="eyebrow">YOUR GOOD FINDS</div><h1>Shopping <em>bag.</em></h1><p>{items.length} {items.length === 1 ? "item" : "items"} in your bag</p></div><Link to="/" className="back-link"><ArrowLeft size={16}/> Continue shopping</Link></div>
    <div className="cart-layout"><section className="cart-items">{items.map(item => <article className="cart-item" key={item._id}>
      <img src={item.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80"} alt={item.name}/>
      <div className="cart-item-info"><span className="product-category">{item.category}</span><h3>{item.name}</h3><strong>₹{Number(item.price).toLocaleString("en-IN")}</strong><div className="quantity-control"><button onClick={() => updateQuantity(item._id,item.quantity-1)}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item._id,item.quantity+1)}><Plus size={14}/></button></div></div>
      <div className="cart-item-end"><strong>₹{(Number(item.price)*item.quantity).toLocaleString("en-IN")}</strong><button className="remove-btn" onClick={() => removeFromCart(item._id)}><Trash2 size={16}/> Remove</button></div>
    </article>)}</section>
    <aside className="order-summary"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><b>₹{subtotal.toLocaleString("en-IN")}</b></div><div className="summary-line"><span>Delivery</span><b>{shipping === 0 ? "FREE" : `₹${shipping}`}</b></div><div className="summary-note">Free delivery on orders above ₹2,000.</div><div className="summary-total"><span>Total</span><strong>₹{(subtotal+shipping).toLocaleString("en-IN")}</strong></div><button className="btn btn-dark btn-full" onClick={() => navigate(user ? "/checkout" : "/login")}>Continue to checkout <ArrowRight size={18}/></button><p className="secure-note">🔒 Secure checkout experience</p></aside></div>
  </main>;
}