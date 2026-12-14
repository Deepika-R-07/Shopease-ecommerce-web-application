
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { apiRequest } from "../api";

export default function Checkout() {
    const { items, subtotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (items.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        if (!/^[0-9]{10}$/.test(form.phone)) {
            setError("Enter a valid 10-digit phone number.");
            return;
        }

        if (!/^[0-9]{6}$/.test(form.pincode)) {
            setError("Enter a valid 6-digit PIN code.");
            return;
        }

        try {
            setLoading(true);

            const result = await apiRequest("/orders", {
                method: "POST",
                body: JSON.stringify({
                    items: items.map(item => ({
                        product: item._id,
                        quantity: item.quantity
                    })),
                    shippingAddress: form
                })
            });

            clearCart();

            navigate("/order-success", {
                state: { order: result.order }
            });

        } catch (err) {
            setError(err.message || "Unable to place order.");
        } finally {
            setLoading(false);
        }
    }

    if (items.length === 0) {
        return (
            <main className="page-shell container">
                <div className="checkout-placeholder">
                    <ShoppingBag size={38} />
                    <h1>Your bag is empty</h1>
                    <p>Add products before proceeding to checkout.</p>
                    <Link to="/products" className="back-link">
                        Continue Shopping
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="page-shell container">
            <div className="checkout-placeholder">
                <div className="auth-icon">
                    <LockKeyhole />
                </div>

                <div className="eyebrow">SECURE CHECKOUT</div>

                <h1>Delivery <em>details.</em></h1>

                <p>
                    Enter your delivery information to place your order.
                </p>

                <form onSubmit={handleSubmit} className="checkout-form">
                    <input
                        name="fullName"
                        placeholder="Full Name"
                        value={form.fullName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="phone"
                        placeholder="10-digit Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        maxLength="10"
                        inputMode="numeric"
                        required
                    />

                    <textarea
                        name="address"
                        placeholder="Full Delivery Address"
                        value={form.address}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="city"
                        placeholder="City"
                        value={form.city}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="state"
                        placeholder="State"
                        value={form.state}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="pincode"
                        placeholder="6-digit PIN Code"
                        value={form.pincode}
                        onChange={handleChange}
                        maxLength="6"
                        inputMode="numeric"
                        required
                    />

                    <div className="checkout-mini">
                        <span>Payment Method</span>
                        <strong>Cash on Delivery</strong>
                    </div>

                    <div className="checkout-mini">
                        <span>{items.length} product(s)</span>
                        <strong>
                            ₹{subtotal.toLocaleString("en-IN")}
                        </strong>
                    </div>

                    {error && (
                        <p style={{ color: "red" }}>{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="checkout-button"
                    >
                        {loading ? "Placing Order..." : "Place Order"}
                    </button>
                </form>

                <Link to="/cart" className="back-link">
                    <ArrowLeft size={16} />
                    Back to your bag
                </Link>
            </div>
        </main>
    );
}
