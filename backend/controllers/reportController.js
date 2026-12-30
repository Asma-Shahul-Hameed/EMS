
const Registration = require("../models/Registration");

exports.getReports = async (req, res) => {
    try {
        const reports = await Registration.aggregate([
            {
                $group: {
                    _id: "$event",
                    totalParticipants: {
                        $sum: 1
                    }
                }
            },
            {
                $lookup: {
                    from: "events",
                    localField: "_id",
                    foreignField: "_id",
                    as: "event"
                }
            },
            {
                $unwind: "$event"
            },
            {
                $project: {
                    _id: 0,
                    event: "$event.eventName",
                    date: "$event.eventDate",
                    totalParticipants: 1
                }
            },
            {
                $sort: {
                    date: 1
                }
            }
        ]);

        res.json(reports);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
