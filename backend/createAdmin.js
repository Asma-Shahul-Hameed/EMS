require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await User.findOne({
            email: "admin@gmail.com"
        });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            "admin123",
            12
        );

        await User.create({
            name: "Admin",
            email: "admin@gmail.com",
            password: hashedPassword
        });

        console.log("Admin account created successfully");

    } catch (error) {
        console.log(error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();