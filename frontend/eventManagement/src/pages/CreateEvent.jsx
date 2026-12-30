
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function CreateEvent() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        eventName: "",
        description: "",
        eventDate: "",
        eventTime: "",
        venue: "",
        capacity: ""
    });

    const [image, setImage] = useState(null);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = new FormData();

            Object.keys(form).forEach(key => {
                data.append(key, form[key]);
            });

            if (image) {
                data.append("image", image);
            }

            await api.post("/events", data);

            alert("Event created successfully!");
            navigate("/events");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create event"
            );
        }
    };

    return (
        <div>
            <h2>Create Event</h2>

            {error && <p className="error">{error}</p>}

            <form className="form-box" onSubmit={handleSubmit}>

                <label>Event Name</label>
                <input
                    type="text"
                    name="eventName"
                    value={form.eventName}
                    onChange={handleChange}
                    required
                />

                <label>Description</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <label>Date</label>
                <input
                    type="date"
                    name="eventDate"
                    value={form.eventDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    required
                />

                <label>Time</label>
                <input
                    type="time"
                    name="eventTime"
                    value={form.eventTime}
                    onChange={handleChange}
                    required
                />

                <label>Venue</label>
                <input
                    type="text"
                    name="venue"
                    value={form.venue}
                    onChange={handleChange}
                    required
                />

                <label>Capacity</label>
                <input
                    type="number"
                    name="capacity"
                    min="1"
                    value={form.capacity}
                    onChange={handleChange}
                    required
                />

                <label>Event Image</label>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={e => setImage(e.target.files[0])}
                />

                <button type="submit">Save Event</button>

            </form>
        </div>
    );
}

export default CreateEvent;
