
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    ShoppingBag,
    Search,
    Menu,
    X,
    UserRound,
    LogOut,
    LayoutDashboard,
    Package
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const { count } = useCart();

    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    function signOut() {
        logout();
        setOpen(false);
        navigate("/");
    }

    function closeMenu() {
        setOpen(false);
    }

    return (
        <header className="site-header">
            <div className="top-strip">
                A little something for every day
                <span>✦</span>
                Discover your next favourite
            </div>

            <nav className="navbar container">

                <button
                    className="icon-btn mobile-menu"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    {open ? <X /> : <Menu />}
                </button>

                <Link to="/" className="brand">
                    <span className="brand-mark">S</span>
                    shopease<span className="brand-dot">.</span>
                </Link>

                <div className={`nav-links ${open ? "nav-open" : ""}`}>

                    <NavLink to="/" onClick={closeMenu}>
                        Home
                    </NavLink>

                    <a href="/#shop" onClick={closeMenu}>
                        Shop
                    </a>

                    <a href="/#categories" onClick={closeMenu}>
                        Categories
                    </a>

                    {user && (
                        <NavLink to="/my-orders" onClick={closeMenu}>
                            <Package size={16} />
                            My Orders
                        </NavLink>
                    )}

                    {isAdmin && (
                        <NavLink to="/admin" onClick={closeMenu}>
                            <LayoutDashboard size={16} />
                            Admin
                        </NavLink>
                    )}

                </div>

                <div className="nav-actions">

                    <button
                        className="icon-btn search-action"
                        aria-label="Go to search"
                        onClick={() => navigate("/?focus=search")}
                    >
                        <Search />
                    </button>

                    <Link
                        className="icon-btn cart-action"
                        to="/cart"
                        aria-label="Shopping cart"
                    >
                        <ShoppingBag />
                        <span className="cart-count">{count}</span>
                    </Link>

                    {user ? (
                        <div className="account-area">
                            <span className="account-name">
                                <UserRound size={16} />
                                {user.name?.split(" ")[0]}
                            </span>

                            <button
                                className="text-btn"
                                onClick={signOut}
                            >
                                <LogOut size={15} />
                                Sign out
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="nav-login">
                            Sign in <span>↗</span>
                        </Link>
                    )}

                </div>
            </nav>
        </header>
    );
}
