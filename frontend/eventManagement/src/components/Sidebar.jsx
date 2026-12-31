
import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isAdmin = user?.role === "admin";

    return (
        <aside className="sidebar">

            <h3>{isAdmin ? "Admin Panel" : "Participant Panel"}</h3>

            <NavLink to="/dashboard">
                Dashboard
            </NavLink>

            <NavLink to="/events">
                {isAdmin ? "Event List" : "Browse Events"}
            </NavLink>

            {isAdmin ? (
                <>
                    <NavLink to="/create-event">
                        Create Event
                    </NavLink>

                    <NavLink to="/registrations">
                        Registration List
                    </NavLink>

                    <NavLink to="/reports">
                        Reports
                    </NavLink>
                </>
            ) : (
                <NavLink to="/my-registrations">
                    My Registrations
                </NavLink>
            )}

        </aside>
    );
}

export default Sidebar;
