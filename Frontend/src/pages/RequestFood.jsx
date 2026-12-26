import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

function RequestFood() {

    const navigate = useNavigate();
    const location = useLocation();

    // If we arrived here from "Request This" on the Browse Donations page,
    // the claimed donation's details are passed through router state.
    const claimed = location.state || null;

    const [request, setRequest] = useState({

        foodType: claimed?.foodType || "",
        quantity: claimed?.quantity || "",
        address: ""

    });

    const handleChange = (e) => {

        setRequest({
            ...request,
            [e.target.name]: e.target.value
        });

    };

    const submitRequest = async (e) => {

        e.preventDefault();

        try {

            await API.post("/requests", {

                ...request,

                // Only included when this request claims a specific donation
                donationId: claimed?.donationId || undefined

            });

            alert(

                claimed
                    ? "Donation Claimed Successfully"
                    : "Food Request Submitted"

            );

            navigate("/beneficiary");

        }

        catch (err) {

            alert(err.response?.data?.message || "Error");

        }

    };

    return (

        <div className="container-fluid">

            <div className="row">

                <div className="col-md-2 p-0">

                    <Sidebar />

                </div>

                <div className="col-md-10 p-4">

                    <div className="container-box">

                        <h2 className="page-title">

                            {claimed ? "Confirm Your Request" : "Request Food"}

                        </h2>

                        {

                            claimed &&

                            <div className="alert alert-info">
                                You're claiming <strong>{claimed.foodType}</strong> from a donor.
                                Confirm the quantity you need and your delivery address below.
                            </div>

                        }

                        <form onSubmit={submitRequest}>

                            <div className="mb-3">

                                <label>Food Type</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="foodType"
                                    value={request.foodType}
                                    onChange={handleChange}
                                    readOnly={!!claimed}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>Quantity</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="quantity"
                                    value={request.quantity}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>Delivery Address</label>

                                <textarea
                                    rows="4"
                                    className="form-control"
                                    name="address"
                                    value={request.address}
                                    onChange={handleChange}
                                    required
                                ></textarea>

                            </div>

                            <button className="btn btn-success">

                                {claimed ? "Confirm Claim" : "Submit Request"}

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default RequestFood;
