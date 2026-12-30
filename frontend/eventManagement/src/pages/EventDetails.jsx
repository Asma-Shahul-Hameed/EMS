
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";

function EventDetails() {
    const { id } = useParams();

    const [event, setEvent] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        api.get(`/events/${id}`)
            .then(res => setEvent(res.data))
            .catch(err => setError("Event not found"));
    }, [id]);

    if (error) return <p className="error">{error}</p>;
    if (!event) return <p>Loading event...</p>;

    return (
        <div className="details-box">
            <h2>Event Details</h2>

            {event.image && (
                <img
                    src={`http://localhost:5000/uploads/${event.image}`}
                    alt={event.eventName}
                    className="event-image"
                />
            )}

            <h3>{event.eventName}</h3>

            <p><b>Description:</b> {event.description}</p>

            <p>
                <b>Date:</b>{" "}
                {new Date(event.eventDate).toLocaleDateString()}
            </p>

            <p><b>Time:</b> {event.eventTime}</p>

            <p><b>Venue:</b> {event.venue}</p>

            <p><b>Capacity:</b> {event.capacity}</p>

            <p><b>Status:</b> {event.status}</p>

            <Link to={`/register/${event._id}`}>
                <button>Register for Event</button>
            </Link>
        </div>
    );
}

export default EventDetails;
