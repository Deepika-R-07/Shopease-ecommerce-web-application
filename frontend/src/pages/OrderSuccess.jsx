
import { Link, useLocation } from "react-router-dom";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";

export default function OrderSuccess() {
    const location = useLocation();
    const order = location.state?.order;

    if (!order) {
        return (
            <main className="page-shell container">
                <div className="checkout-placeholder">
                    <Package size={40} />
                    <h1>Order details unavailable</h1>
                    <p>Please visit your orders page to check your purchase.</p>
                    <Link to="/" className="btn btn-dark">
                        Back to Home
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="page-shell container">
            <div className="checkout-placeholder">
                <div className="auth-icon">
                    <CheckCircle size={38} />
                </div>

                <div className="eyebrow">ORDER CONFIRMED</div>

                <h1>Thank you for <em>shopping!</em></h1>

                <p>
                    Your order has been placed successfully.
                    Pay cash when your order is delivered.
                </p>

                <div className="checkout-mini">
                    <span>Order ID</span>
                    <strong>{order._id}</strong>
                </div>

                <div className="checkout-mini">
                    <span>Total Amount</span>
                    <strong>
                        ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                    </strong>
                </div>

                <div className="checkout-mini">
                    <span>Payment Method</span>
                    <strong>Cash on Delivery</strong>
                </div>

                <div className="checkout-mini">
                    <span>Order Status</span>
                    <strong>{order.status}</strong>
                </div>

                <Link to="/" className="btn btn-dark">
                    <ShoppingBag size={16} />
                    Continue Shopping
                </Link>
            </div>
        </main>
    );
}
