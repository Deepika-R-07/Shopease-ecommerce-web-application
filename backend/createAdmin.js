
const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "admin@example.com";
        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Admin account already exists");
        } else {
            const hashedPassword = await bcrypt.hash(
                "Admin123",
                10
            );

            await User.create({
                name: "Store Admin",
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
