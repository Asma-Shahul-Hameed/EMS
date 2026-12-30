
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
const upload = require("../middleware/upload");
router.get("/", protect, getEvents);
router.get("/dashboard", protect, getDashboard);

// Public event details
router.get("/:id", getEventById);

// Admin-only operations
router.post("/", protect, upload.single("image"), createEvent);
router.put("/:id", protect, upload.single("image"), updateEvent);
router.delete("/:id", protect, deleteEvent);router.get("/", protect, getEvents);
router.get("/dashboard", protect, getDashboard);

// Public event details
router.get("/:id", getEventById);

// Admin-only operations
router.post("/", protect, upload.single("image"), createEvent);
router.put("/:id", protect, upload.single("image"), updateEvent);
router.delete("/:id", protect, deleteEvent);


module.exports = router;
