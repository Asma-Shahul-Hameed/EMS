
import React, { useEffect, useState } from "react";
import api from "../api";

function Reports() {
    const [reports, setReports] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        api.get("/reports")
            .then(res => setReports(res.data))
            .catch(err => setError("Unable to load reports"));
    }, []);

    return (
        <div>
            <h2>Event Reports</h2>

            {error && <p className="error">{error}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Event</th>
                        <th>Date</th>
                        <th>Total Participants</th>
                    </tr>
                </thead>

                <tbody>
                    {reports.map((r, index) => (
                        <tr key={index}>
                            <td>{r.event}</td>

                            <td>
                                {new Date(r.date)
                                    .toLocaleDateString()}
                            </td>

                            <td>{r.totalParticipants}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {reports.length === 0 && !error && (
                <p>No report data available.</p>
            )}
        </div>
    );
}

export default Reports;
