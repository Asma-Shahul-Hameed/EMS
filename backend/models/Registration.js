
const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },
    participant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
    },
    registrationDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports =mongoose.models.Registration || mongoose.model(
    "Registration",
    registrationSchema
);
