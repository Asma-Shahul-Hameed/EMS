
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const mongoose = require("mongoose");

// Register participant
exports.createRegistration = async (req, res) => {
    try {
        const { name, email, phone, eventId } = req.body;

        if (!name || !email || !phone || !eventId) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                message: "Invalid event ID"
            });
        }

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        if (
            event.status !== "Upcoming" ||
            new Date(event.eventDate) < new Date()
        ) {
            return res.status(400).json({
                message: "Event is unavailable for registration"
            });
        }

        const count = await Registration.countDocuments({
            event: eventId
        });

        if (count >= event.capacity) {
            return res.status(400).json({
                message: "Event capacity is full"
            });
        }

        const existing = await Registration.findOne({
            email: email.toLowerCase().trim(),
            event: eventId
        });

        if (existing) {
            return res.status(400).json({
                message: "Already registered for this event"
            });
        }

        // Save registration with authenticated user ID
        const registration = await Registration.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            phone: phone.trim(),
            event: eventId,
            participant: req.user.id
        });

        res.status(201).json({
            message: "Registration successful",
            registration
        });

    } catch (error) {
        console.error("Registration Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Admin: Get all registrations
exports.getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find()
            .populate("event", "eventName eventDate venue")
            .sort({ registrationDate: -1 });

        res.status(200).json(registrations);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Participant: Get only their registrations
exports.getMyRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find({
            participant: req.user.id
        })
            .populate("event", "eventName eventDate venue")
            .sort({ registrationDate: -1 });

        res.status(200).json(registrations);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message
        });
    }
};
