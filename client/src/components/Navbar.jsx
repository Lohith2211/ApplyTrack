
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/dashboard" className="navbar-brand">
                ApplyTrack
            </Link>

            <div className="navbar-links">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/applications">Applications</Link>

                <span className="navbar-user">
                    Hello, {user?.name || "User"}
                </span>

                <button onClick={handleLogout} className="logout-button">
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
