
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isAdmin = user?.role === "admin";

    const [data, setData] = useState({
        totalEvents: 0,
        upcomingEvents: 0
    });

    useEffect(() => {
        if (!isAdmin) return;

        api.get("/events/dashboard")
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, [isAdmin]);

    return (
        <div>
            <h2>Dashboard</h2>

            <h3>
                Welcome, {user?.name || "User"}!
            </h3>

            {isAdmin ? (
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
            ) : (
                <div className="participant-dashboard">
                    <h3>Welcome to the Event Management System</h3>

                    <p>
                        Explore upcoming events and manage
                        your event registrations.
                    </p>

                    <div className="dashboard-cards">
                        <div className="card">
                            <h3>Explore Events</h3>
                            <p>Discover and register for events.</p>
                            <Link to="/events">
                                Browse Events
                            </Link>
                        </div>

                        <div className="card">
                            <h3>My Registrations</h3>
                            <p>View your registered events.</p>
                            <Link to="/my-registrations">
                                View Registrations
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;
