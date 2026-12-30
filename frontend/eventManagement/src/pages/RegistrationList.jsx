
import React, { useEffect, useState } from "react";
import api from "../api";

function RegistrationList() {
    const [registrations, setRegistrations] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        api.get("/registrations")
            .then(res => setRegistrations(res.data))
            .catch(err => setError("Unable to load registrations"));
    }, []);

    return (
        <div>
            <h2>Registration List</h2>

            {error && <p className="error">{error}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Participant</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Event</th>
                        <th>Registration Date</th>
                    </tr>
                </thead>

                <tbody>
                    {registrations.map(r => (
                        <tr key={r._id}>
                            <td>{r.name}</td>
                            <td>{r.email}</td>
                            <td>{r.phone}</td>
                            <td>
                                {r.event?.eventName || "Unavailable"}
                            </td>
                            <td>
                                {new Date(r.registrationDate)
                                    .toLocaleDateString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {registrations.length === 0 && !error && (
                <p>No registrations available.</p>
            )}
        </div>
    );
}

export default RegistrationList;
