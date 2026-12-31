
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { useNavigate } from "react-router-dom";





function EventRegistration() {
    const { id } = useParams();

    const [eventName, setEventName] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: ""
    });
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/events/${id}`)
            .then(res => setEventName(res.data.eventName))
            .catch(err => setError("Event not found"));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        try {
            await api.post("/registrations", {
                ...form,
                eventId: id
            });

            setMessage("Registration successful!");

            setForm({
                name: "",
                email: "",
                phone: ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <div className="form-box">
            <h2>Event Registration</h2>

            <h3>{eventName}</h3>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>

                <label>Participant Name</label>
                <input
                    type="text"
                    value={form.name}
                    onChange={e =>
                        setForm({
                            ...form,
                            name: e.target.value
                        })
                    }
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={form.email}
                    onChange={e =>
                        setForm({
                            ...form,
                            email: e.target.value
                        })
                    }
                    required
                />

                <label>Phone</label>
                <input
                    type="tel"
                    value={form.phone}
                    onChange={e =>
                        setForm({
                            ...form,
                            phone: e.target.value
                        })
                    }
                    required
                />

                <button type="submit">Submit Registration</button>
                <button onClick={() => navigate("/")}>
    Back to Dashboard
</button>
                
            </form>
        </div>
    );
}

export default EventRegistration;
