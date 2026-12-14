
import { Routes, Route } from "react-router-dom";
import MyOrders from "./pages/MyOrders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

export default function App() {
    return (
        <div className="app-shell">
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/cart" element={<Cart />} />

                <Route
                    path="/checkout"
                    element={
                        <ProtectedRoute>
                            <Checkout />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/order-success"
                    element={<OrderSuccess />}
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute admin>
                            <Admin />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={
                        <main className="page-shell container empty-state">
                            <h1>Page not found</h1>
                            <a className="btn btn-dark" href="/">
                                Back home
                            </a>
                        </main>
                    }
                />
                <Route
    path="/my-orders"
    element={
        <ProtectedRoute>
            <MyOrders />
        </ProtectedRoute>
    }
/>
            </Routes>

            <Footer />
        </div>
    );
}
