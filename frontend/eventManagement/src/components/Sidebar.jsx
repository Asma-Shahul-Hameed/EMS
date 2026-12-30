
import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <h3>Admin Panel</h3>

            <NavLink to="/dashboard">Dashboard</NavLink>

            <NavLink to="/create-event">Create Event</NavLink>

            <NavLink to="/events">Event List</NavLink>

            <NavLink to="/registrations">Registration List</NavLink>

            <NavLink to="/reports">Reports</NavLink>
        </aside>
    );
}

export default Sidebar;
