import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import React from "react";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        role: "donor"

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

            await API.post("/auth/register", form);

            alert("Registration Successful");

            navigate("/login");

        }

        catch (err) {

            alert(
                err.response?.data?.message || "Registration Failed"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-7">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center text-success mb-4">
                                Register
                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Name</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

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

                                <div className="mb-3">

                                    <label>Phone</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Address</label>

                                    <textarea
                                        className="form-control"
                                        name="address"
                                        rows="3"
                                        value={form.address}
                                        onChange={handleChange}
                                        required
                                    ></textarea>

                                </div>

                                <div className="mb-3">

                                    <label>Role</label>

                                    <select
                                        className="form-select"
                                        name="role"
                                        value={form.role}
                                        onChange={handleChange}
                                    >

                                        <option value="donor">
                                            Donor
                                        </option>

                                        <option value="beneficiary">
                                            Beneficiary
                                        </option>

                                        <option value="volunteer">
                                            Volunteer
                                        </option>

                                    </select>

                                </div>

                                <button className="btn btn-success w-100">
                                    Register
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                Already have an account?

                                <Link to="/login">
                                    {" "}Login
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Register;