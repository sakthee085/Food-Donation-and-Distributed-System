import { Link, useNavigate } from "react-router-dom";
import React from "react";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-success">

            <div className="container">

                <Link className="navbar-brand fw-bold" to="/">
                    Food Donation System
                </Link>

                <button
                    className="navbar-toggler"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="menu">

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>

                        {!token && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">
                                        Login
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}

                        {token && (
                            <li className="nav-item">
                                <button
                                    className="btn btn-danger ms-2"
                                    onClick={logout}
                                >
                                    Logout
                                </button>
                            </li>
                        )}

                    </ul>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;