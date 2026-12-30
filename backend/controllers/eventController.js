
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// Create event
exports.createEvent = async (req, res) => {
    try {
        const {
            eventName,
            description,
            eventDate,
            eventTime,
            venue,
            capacity
        } = req.body;

        const event = await Event.create({
            eventName,
            description,
            eventDate,
            eventTime,
            venue,
            capacity,
            image: req.file ? req.file.filename : ""
        });

        res.status(201).json({
            message: "Event created successfully",
            event
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get all events
exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({
            eventDate: 1
        });

        res.json(events);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get single event
exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.json(event);

    } catch (error) {
        res.status(400).json({
            message: "Invalid event ID"
        });
    }
};

// Update event
exports.updateEvent = async (req, res) => {
    try {
        const data = { ...req.body };

        if (req.file) {
            data.image = req.file.filename;
        }

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            data,
            { new: true, runValidators: true }
        );

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.json({
            message: "Event updated successfully",
            event
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete event
exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        const registrations = await Registration.countDocuments({
            event: event._id
        });

        if (registrations > 0) {
            return res.status(400).json({
                message: "Cannot delete an event with registrations"
            });
        }

        await event.deleteOne();

        res.json({
            message: "Event deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Dashboard data
exports.getDashboard = async (req, res) => {
    try {
        const totalEvents = await Event.countDocuments();

        const upcomingEvents = await Event.countDocuments({
            eventDate: { $gte: new Date() },
            status: "Upcoming"
        });

        res.json({
            totalEvents,
            upcomingEvents
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
