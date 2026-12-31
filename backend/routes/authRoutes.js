
const express = require("express");
const router = express.Router();

const {
    login,
    register
} = require("../controllers/authController");

// Participant signup
router.post("/register", register);

// Login for admin and participants
router.post("/login", login);

module.exports = router;

