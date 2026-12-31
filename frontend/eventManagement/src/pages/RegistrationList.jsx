
import React, { useEffect, useState } from "react";
import api from "../api";

function RegistrationList() {
    const [registrations, setRegistrations] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const isAdmin = user?.role === "admin";

    useEffect(() => {
        const fetchRegistrations = async () => {
            try {
                setLoading(true);
                setError("");

                const endpoint = isAdmin
                    ? "/registrations"
                    : "/registrations/my-registrations";

                const res = await api.get(endpoint);

                setRegistrations(res.data);

            } catch (err) {
                console.error("Registration error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load registrations"
                );

            } finally {
                setLoading(false);
            }
        };

        fetchRegistrations();
    }, [isAdmin]);

    if (!user) {
        return <p>Please log in to continue.</p>;
    }

    return (
        <div>
            <h2>
                {isAdmin ? "Registration List" : "My Registrations"}
            </h2>

            {loading && <p>Loading registrations...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <>
                    <table>
                        <thead>
                            <tr>
                                {isAdmin && <th>Participant</th>}
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Event</th>
                                <th>Registration Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {registrations.map(r => (
                                <tr key={r._id}>
                                    {isAdmin && (
                                        <td>{r.name}</td>
                                    )}

                                    <td>{r.email}</td>
                                    <td>{r.phone}</td>

                                    <td>
                                        {r.event?.eventName || "Unavailable"}
                                    </td>

                                    <td>
                                        {r.registrationDate
                                            ? new Date(
                                                r.registrationDate
                                            ).toLocaleDateString()
                                            : "Unavailable"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {registrations.length === 0 && (
                        <p>
                            {isAdmin
                                ? "No registrations available."
                                : "You have not registered for any events yet."}
                        </p>
                    )}
                </>
            )}
        </div>
    );
}

export default RegistrationList;
