
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to="/dashboard" className="logo">
                Event Management
            </Link>

            <button onClick={logout}>
                Logout
            </button>
        </nav>
    );
}

export default Navbar;
