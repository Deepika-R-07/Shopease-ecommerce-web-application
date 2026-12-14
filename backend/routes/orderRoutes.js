
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// PLACE ORDER (COD)
router.post("/", protect, async (req, res) => {
    try {
        const { items, shippingAddress } = req.body;

        if (!items || items.length === 0 || !shippingAddress) {
            return res.status(400).json({
                message: "Cart and delivery address are required"
            });
        }

        const requiredFields = [
            "fullName", "phone", "address",
            "city", "state", "pincode"
        ];

        for (const field of requiredFields) {
            if (!shippingAddress[field]?.trim()) {
                return res.status(400).json({
                    message: `${field} is required`
                });
            }
        }

        const orderItems = [];
        let totalAmount = 0;

        for (const item of items) {
            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    message: "Invalid product quantity"
                });
            }

            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            if (product.stock < quantity) {
                return res.status(400).json({
                    message: `${product.name} has insufficient stock`
                });
            }

            orderItems.push({
                product: product._id,
                name: product.name,
                image: product.image,
                price: product.price,
                quantity
            });

            totalAmount += product.price * quantity;
        }

        // Reduce product stock
        for (const item of orderItems) {
            const result = await Product.updateOne(
                {
                    _id: item.product,
                    stock: { $gte: item.quantity }
                },
                {
                    $inc: { stock: -item.quantity }
                }
            );

            if (result.modifiedCount !== 1) {
                return res.status(409).json({
                    message: "Product stock changed. Please try again."
                });
            }
        }

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            shippingAddress,
            totalAmount,
            paymentMethod: "COD"
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET MY ORDERS
router.get("/my-orders", protect, async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json({
            message: "Orders fetched successfully",
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET ALL ORDERS (ADMIN ONLY)
router.get("/", protect, adminOnly, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.json({
            message: "All orders fetched successfully",
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// UPDATE ORDER STATUS (ADMIN ONLY)
router.put("/:id/status", protect, adminOnly, async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Confirmed",
            "Shipped",
            "Delivered",
            "Cancelled"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
