
import { useEffect, useState } from "react";
import {
    Package,
    Plus,
    Pencil,
    Trash2,
    RefreshCw,
    X,
    ShoppingBag,
    Truck
} from "lucide-react";

import { apiRequest } from "../api";

const blank = {
    name: "",
    description: "",
    price: "",
    category: "Electronics",
    stock: "",
    image: ""
};

const orderStatuses = [
    "Pending",
    "Confirmed",
    "Shipped",
    "Delivered",
    "Cancelled"
];

export default function Admin() {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    const [form, setForm] = useState(blank);
    const [editing, setEditing] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [busy, setBusy] = useState(false);
    const [updatingOrder, setUpdatingOrder] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // LOAD PRODUCTS
    async function loadProducts() {
        try {
            const data = await apiRequest("/products");
            setProducts(data.products || []);
        } catch (err) {
            setError(err.message);
        }
    }

    // LOAD ALL ORDERS
    async function loadOrders() {
        try {
            const data = await apiRequest("/orders");
            setOrders(data.orders || []);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        loadProducts();
        loadOrders();
    }, []);

    // EDIT PRODUCT
    function startEdit(product) {
        setEditing(product._id);

        setForm({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            stock: product.stock,
            image: product.image || ""
        });

        setShowForm(true);
        setMessage("");
    }

    // ADD PRODUCT
    function startAdd() {
        setEditing(null);
        setForm(blank);
        setShowForm(true);
        setMessage("");
    }

    // SAVE PRODUCT
    async function submit(e) {
        e.preventDefault();

        setBusy(true);
        setError("");
        setMessage("");

        const payload = {
            ...form,
            price: Number(form.price),
            stock: Number(form.stock)
        };

        try {
            if (editing) {
                await apiRequest(`/products/${editing}`, {
                    method: "PUT",
                    body: JSON.stringify(payload)
                });
            } else {
                await apiRequest("/products", {
                    method: "POST",
                    body: JSON.stringify(payload)
                });
            }

            setMessage(
                editing
                    ? "Product updated successfully."
                    : "Product added successfully."
            );

            setShowForm(false);
            setForm(blank);
            setEditing(null);

            await loadProducts();

        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    // DELETE PRODUCT
    async function remove(id) {
        if (!window.confirm("Delete this product? This action cannot be undone.")) {
            return;
        }

        try {
            await apiRequest(`/products/${id}`, {
                method: "DELETE"
            });

            setMessage("Product deleted.");
            await loadProducts();

        } catch (err) {
            setError(err.message);
        }
    }

    // UPDATE ORDER STATUS
    async function updateOrderStatus(orderId, status) {
        setUpdatingOrder(orderId);
        setError("");
        setMessage("");

        try {
            await apiRequest(`/orders/${orderId}/status`, {
                method: "PUT",
                body: JSON.stringify({ status })
            });

            setMessage("Order status updated successfully.");

            await loadOrders();

        } catch (err) {
            setError(err.message);
        } finally {
            setUpdatingOrder("");
        }
    }

    return (
        <main className="page-shell container admin-page">

            {/* ADMIN HEADING */}

            <div className="admin-heading">
                <div>
                    <div className="eyebrow">
                        STORE CONTROL CENTRE
                    </div>

                    <h1>
                        Admin <em>dashboard.</em>
                    </h1>

                    <p>
                        Manage your catalogue and customer orders.
                    </p>
                </div>

                <button
                    className="btn btn-dark"
                    onClick={startAdd}
                >
                    <Plus size={18} />
                    Add product
                </button>
            </div>

            {/* STATISTICS */}

            <div className="admin-stats">
                <div>
                    <span>Total products</span>
                    <strong>{products.length}</strong>
                    <Package />
                </div>

                <div>
                    <span>Total orders</span>
                    <strong>{orders.length}</strong>
                    <ShoppingBag />
                </div>

                <div>
                    <span>Catalogue status</span>
                    <strong>Live</strong>
                    <span className="status-indicator">●</span>
                </div>
            </div>

            {message && (
                <div className="alert success">
                    {message}
                </div>
            )}

            {error && (
                <div className="alert error">
                    {error}
                </div>
            )}

            {/* PRODUCT FORM */}

            {showForm && (
                <form
                    className="admin-form"
                    onSubmit={submit}
                >
                    <div className="form-heading">
                        <h2>
                            {editing ? "Edit product" : "Add a new product"}
                        </h2>

                        <button
                            type="button"
                            className="icon-btn"
                            onClick={() => setShowForm(false)}
                        >
                            <X />
                        </button>
                    </div>

                    <div className="admin-form-grid">

                        <label>
                            Product name
                            <input
                                required
                                value={form.name}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        name: e.target.value
                                    })
                                }
                            />
                        </label>

                        <label>
                            Category
                            <input
                                required
                                value={form.category}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        category: e.target.value
                                    })
                                }
                            />
                        </label>

                        <label>
                            Price (₹)
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                required
                                value={form.price}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        price: e.target.value
                                    })
                                }
                            />
                        </label>

                        <label>
                            Stock quantity
                            <input
                                type="number"
                                min="0"
                                required
                                value={form.stock}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        stock: e.target.value
                                    })
                                }
                            />
                        </label>

                        <label className="wide-field">
                            Image URL
                            <input
                                type="url"
                                placeholder="https://..."
                                value={form.image}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        image: e.target.value
                                    })
                                }
                            />
                        </label>

                        <label className="wide-field">
                            Description
                            <textarea
                                required
                                rows="3"
                                value={form.description}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        description: e.target.value
                                    })
                                }
                            />
                        </label>

                    </div>

                    <button
                        className="btn btn-dark"
                        disabled={busy}
                    >
                        {busy
                            ? "Saving..."
                            : editing
                                ? "Save changes"
                                : "Create product"}
                    </button>
                </form>
            )}

            {/* PRODUCT CATALOGUE */}

            <div className="admin-table-wrap">

                <div className="admin-table-title">
                    <h2>Product catalogue</h2>

                    <button
                        className="text-btn"
                        onClick={loadProducts}
                    >
                        <RefreshCw size={15} />
                        Refresh
                    </button>
                </div>

                {products.length === 0 ? (
                    <div className="empty-state">
                        <Package />
                        <h3>Your catalogue is waiting</h3>
                        <p>Add your first product to get started.</p>

                        <button
                            className="btn btn-dark"
                            onClick={startAdd}
                        >
                            Add first product
                        </button>
                    </div>
                ) : (
                    <div className="table-scroll">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map(p => (
                                    <tr key={p._id}>
                                        <td>
                                            <div className="table-product">
                                                <img
                                                    src={
                                                        p.image ||
                                                        "https://placehold.co/80x80?text=Item"
                                                    }
                                                    alt={p.name}
                                                />
                                                <b>{p.name}</b>
                                            </div>
                                        </td>

                                        <td>{p.category}</td>

                                        <td>
                                            ₹{Number(p.price).toLocaleString("en-IN")}
                                        </td>

                                        <td>
                                            <span className={
                                                p.stock > 0
                                                    ? "stock-badge"
                                                    : "stock-badge out"
                                            }>
                                                {p.stock} units
                                            </span>
                                        </td>

                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    onClick={() => startEdit(p)}
                                                    aria-label="Edit product"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    onClick={() => remove(p._id)}
                                                    aria-label="Delete product"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ORDER MANAGEMENT */}

            <div className="admin-table-wrap">

                <div className="admin-table-title">
                    <h2>
                        <Truck size={20} />
                        Customer Orders
                    </h2>

                    <button
                        className="text-btn"
                        onClick={loadOrders}
                    >
                        <RefreshCw size={15} />
                        Refresh Orders
                    </button>
                </div>

                {orders.length === 0 ? (
                    <div className="empty-state">
                        <ShoppingBag />
                        <h3>No orders yet</h3>
                        <p>Customer orders will appear here.</p>
                    </div>
                ) : (
                    <div className="table-scroll">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Products</th>
                                    <th>Total</th>
                                    <th>Payment</th>
                                    <th>Order Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map(order => (
                                    <tr key={order._id}>

                                        <td>
                                            <b>#{order._id.slice(-8)}</b>
                                            <p>
                                                {new Date(
                                                    order.createdAt
                                                ).toLocaleDateString("en-IN")}
                                            </p>
                                        </td>

                                        <td>
                                            <b>
                                                {order.user?.name || "Customer"}
                                            </b>
                                            <p>
                                                {order.user?.email || ""}
                                            </p>
                                        </td>

                                        <td>
                                            {order.items.map((item, index) => (
                                                <p key={index}>
                                                    {item.name} × {item.quantity}
                                                </p>
                                            ))}
                                        </td>

                                        <td>
                                            <b>
                                                ₹{Number(
                                                    order.totalAmount
                                                ).toLocaleString("en-IN")}
                                            </b>
                                        </td>

                                        <td>
                                            <b>COD</b>
                                            <p>{order.paymentStatus}</p>
                                        </td>

                                        <td>
                                            <select
                                                value={order.status}
                                                disabled={updatingOrder === order._id}
                                                onChange={e =>
                                                    updateOrderStatus(
                                                        order._id,
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                {orderStatuses.map(status => (
                                                    <option
                                                        key={status}
                                                        value={status}
                                                    >
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>

                                            {updatingOrder === order._id && (
                                                <p>Updating...</p>
                                            )}
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

        </main>
    );
}
