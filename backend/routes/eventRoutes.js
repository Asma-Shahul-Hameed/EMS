
const express = require("express");
const router = express.Router();

const {
    createEvent,
    getEvents,
    getEventById,
    updateEvent,
    deleteEvent,
    getDashboard
} = require("../controllers/eventController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const upload = require("../middleware/upload");

// Admin and participants can view events
router.get("/", protect, getEvents);

// Only admin can access admin dashboard data
router.get(
    "/dashboard",
    protect,
    authorizeRoles("admin"),
    getDashboard
);

// View individual event details
router.get("/:id", protect, getEventById);

// Admin-only event management
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    upload.single("image"),
    createEvent
);

router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    upload.single("image"),
    updateEvent
);

router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteEvent
);

module.exports = router;
