
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
    type: String,
    enum: ["admin", "participant"],
    default: "participant"
}
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
