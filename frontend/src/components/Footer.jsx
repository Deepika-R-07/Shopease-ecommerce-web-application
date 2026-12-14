import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand footer-logo"><span className="brand-mark">S</span> shopease<span className="brand-dot">.</span></Link>
          <p>Thoughtful finds. Everyday favourites. A little easier, a little better.</p>
          <div className="socials"><a href="#instagram" aria-label="Instagram"><Instagram/></a><a href="#facebook" aria-label="Facebook"><Facebook/></a><a href="#twitter" aria-label="Twitter"><Twitter/></a></div>
        </div>
        <div><h4>Explore</h4><a href="/#shop">Shop all</a><a href="/#categories">Categories</a><Link to="/cart">Your cart</Link></div>
        <div><h4>Customer care</h4><a href="#help">Help centre</a><a href="#shipping">Shipping information</a><a href="#returns">Returns & refunds</a></div>
        <div className="newsletter"><h4>Good things, occasionally.</h4><p>Stay in the loop for new arrivals and special finds.</p><form onSubmit={e => {e.preventDefault(); alert("Thanks for subscribing!");}}><input type="email" placeholder="Your email address" required/><button aria-label="Subscribe"><ArrowUpRight/></button></form></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} ShopEase. All rights reserved.</span><span>Made for better everyday shopping.</span></div>
    </footer>
  );
}