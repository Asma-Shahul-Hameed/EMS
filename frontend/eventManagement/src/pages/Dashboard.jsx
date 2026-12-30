
import React, { useEffect, useState } from "react";
import api from "../api";

function Dashboard() {
    const [data, setData] = useState({
        totalEvents: 0,
        upcomingEvents: 0
    });

    useEffect(() => {
        api.get("/events/dashboard")
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div>
            <h2>Dashboard</h2>

            <div className="dashboard-cards">
                <div className="card">
                    <h3>Total Events</h3>
                    <h1>{data.totalEvents}</h1>
                </div>

                <div className="card">
                    <h3>Upcoming Events</h3>
                    <h1>{data.upcomingEvents}</h1>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
