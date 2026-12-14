
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, RefreshCw } from "lucide-react";
import { apiRequest } from "../api";

const statuses = ["Pending", "Confirmed", "Shipped", "Delivered"];

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchOrders();
    }, []);

    async function fetchOrders() {
        try {
            setLoading(true);
            setError("");

            const result = await apiRequest("/orders/my-orders");
            setOrders(result.orders || []);
        } catch (err) {
            setError(err.message || "Unable to load your orders.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="page-shell container">
            <div className="eyebrow">YOUR SHOPPING HISTORY</div>
            <h1>My <em>Orders.</em></h1>
            <p>View your purchases and track their delivery status.</p>

            {loading && <p>Loading your orders...</p>}

            {error && (
                <div>
                    <p style={{ color: "red" }}>{error}</p>
                    <button onClick={fetchOrders}>
                        <RefreshCw size={16} /> Try Again
                    </button>
                </div>
            )}

            {!loading && !error && orders.length === 0 && (
                <div className="checkout-placeholder">
                    <Package size={40} />
                    <h2>No orders yet</h2>
                    <p>Your orders will appear here after checkout.</p>
                    <Link to="/" className="btn btn-dark">
                        Start Shopping
                    </Link>
                </div>
            )}

            <div className="my-orders-list">
                {orders.map(order => {
                    const currentStep = statuses.indexOf(order.status);

                    return (
                        <article
                            key={order._id}
                            className="order-card"
                        >
                            <div className="order-header">
                                <div>
                                    <strong>Order #{order._id.slice(-8)}</strong>
                                    <p>
                                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                    </p>
                                </div>

                                <strong>
                                    ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div className="order-products">
                                {order.items.map((item, index) => (
                                    <div key={index} className="order-product">
                                        {item.image && (
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                width="65"
                                                height="65"
                                                style={{ objectFit: "cover" }}
                                            />
                                        )}

                                        <div>
                                            <strong>{item.name}</strong>
                                            <p>
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="order-details">
                                <p>
                                    <strong>Payment:</strong> Cash on Delivery
                                </p>

                                <p>
                                    <strong>Payment Status:</strong> {order.paymentStatus}
                                </p>

                                <p>
                                    <strong>Delivery Status:</strong> {order.status}
                                </p>
                            </div>

                            {order.status === "Cancelled" ? (
                                <p style={{ color: "red" }}>
                                    This order has been cancelled.
                                </p>
                            ) : (
                                <div className="order-tracking">
                                    <strong>Order Tracking</strong>

                                    <div className="tracking-steps">
                                        {statuses.map((status, index) => (
                                            <div
                                                key={status}
                                                className={`tracking-step ${
                                                    currentStep >= index ? "completed" : ""
                                                }`}
                                            >
                                                <span className="tracking-dot"></span>
                                                <small>{status}</small>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
        </main>
    );
}
