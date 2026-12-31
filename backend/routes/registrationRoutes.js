
const express = require("express");
const router = express.Router();

const {
    createRegistration,
    getRegistrations,
    getMyRegistrations
} = require("../controllers/registrationController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Participant registration
router.post(
    "/",
    protect,
    authorizeRoles("participant"),
    createRegistration
);

// Admin: All registrations
router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    getRegistrations
);

// Participant: Own registrations only
router.get(
    "/my-registrations",
    protect,
    authorizeRoles("participant"),
    getMyRegistrations
);

module.exports = router;
