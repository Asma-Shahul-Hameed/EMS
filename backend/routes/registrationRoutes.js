
const express = require("express");
const router = express.Router();

const {
    createRegistration,
    getRegistrations
} = require("../controllers/registrationController");

const protect = require("../middleware/authMiddleware");

router.post("/", createRegistration);
router.get("/", protect, getRegistrations);

module.exports = router;
