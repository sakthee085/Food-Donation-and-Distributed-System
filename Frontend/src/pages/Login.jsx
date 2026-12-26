import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import React from "react";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await API.post("/auth/login", form);

            localStorage.setItem("token", res.data.token);

            localStorage.setItem("role", res.data.role);

            localStorage.setItem("userId", res.data.user.id);

            alert("Login Successful");

            switch (res.data.role) {

                case "donor":
                    navigate("/donor");
                    break;

                case "beneficiary":
                    navigate("/beneficiary");
                    break;

                case "volunteer":
                    navigate("/volunteer");
                    break;

                case "admin":
                    navigate("/admin");
                    break;

                default:
                    navigate("/");
            }

        } catch (err) {

            alert(
                err.response?.data?.message || "Login Failed"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center text-success mb-4">
                                Login
                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Email</label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Password</label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <button className="btn btn-success w-100">
                                    Login
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                New User?

                                <Link to="/register">
                                    {" "}Register
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Login;