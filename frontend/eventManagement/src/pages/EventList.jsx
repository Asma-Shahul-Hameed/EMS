
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function EventList() {
    const [events, setEvents] = useState([]);
    const [error, setError] = useState("");

    const getEvents = async () => {
        try {
            const res = await api.get("/events");
            setEvents(res.data);
        } catch (err) {
            setError("Unable to load events");
        }
    };

    useEffect(() => {
        getEvents();
    }, []);

    const deleteEvent = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) {
            return;
        }

        try {
            await api.delete(`/events/${id}`);
            alert("Event deleted successfully");
            getEvents();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete event"
            );
        }
    };

    return (
        <div>
            <h2>Event List</h2>

            <Link to="/create-event">
                <button>+ Create Event</button>
            </Link>

            {error && <p className="error">{error}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Event Name</th>
                        <th>Date</th>
                        <th>Venue</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {events.map(event => (
                        <tr key={event._id}>
                            <td>{event.eventName}</td>

                            <td>
                                {new Date(event.eventDate)
                                    .toLocaleDateString()}
                            </td>

                            <td>{event.venue}</td>

                            <td>{event.status}</td>

                            <td>
                                <Link to={`/event/${event._id}`}>
                                    <button className="view-btn">
                                        View
                                    </button>
                                </Link>

                                <button
                                    className="delete-btn"
                                    onClick={() =>
                                        deleteEvent(event._id)
                                    }
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {events.length === 0 && !error && (
                <p>No events available.</p>
            )}
        </div>
    );
}

export default EventList;
