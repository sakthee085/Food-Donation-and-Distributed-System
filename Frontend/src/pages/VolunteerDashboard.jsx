import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

function VolunteerDashboard() {

    const [requests, setRequests] = useState([]);

    useEffect(() => {

        fetchRequests();

    }, []);

    const fetchRequests = async () => {

        try {

            const res = await API.get("/requests");

            setRequests(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    // Volunteer accepts a pending request (assigns themselves to it)
    const acceptRequest = async (id) => {

        try {

            await API.put(`/requests/${id}/assign`);

            fetchRequests();

        }

        catch (err) {

            console.log(err);

            alert(err.response?.data?.message || "Could not accept this request");

        }

    };

    // Volunteer marks an assigned request as delivered
    const markDelivered = async (id) => {

        try {

            await API.put(`/requests/${id}`, {
                status: "Delivered"
            });

            fetchRequests();

        }

        catch (err) {

            console.log(err);

            alert(err.response?.data?.message || "Could not update this request");

        }

    };

    const renderAction = (item) => {

        if (item.status === "Pending") {

            return (
                <button
                    className="btn btn-success"
                    onClick={() => acceptRequest(item._id)}
                >
                    Accept
                </button>
            );

        }

        if (item.status === "Assigned") {

            return (
                <button
                    className="btn btn-primary"
                    onClick={() => markDelivered(item._id)}
                >
                    Mark Delivered
                </button>
            );

        }

        return <span className="text-success fw-bold">Delivered</span>;

    };

    return (

        <div className="container-fluid">

            <div className="row">

                <div className="col-md-2 p-0">

                    <Sidebar />

                </div>

                <div className="col-md-10 p-4">

                    <h2 className="page-title">

                        Volunteer Dashboard

                    </h2>

                    <table className="table table-bordered">

                        <thead>

                            <tr>

                                <th>Food</th>

                                <th>Quantity</th>

                                <th>Address</th>

                                <th>Status</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                requests.map((item) => (
                                    <tr key={item._id}>

                                        <td>{item.foodType}</td>

                                        <td>{item.quantity}</td>

                                        <td>{item.address}</td>

                                        <td>{item.status}</td>

                                        <td>
                                            {renderAction(item)}
                                        </td>

                                    </tr>
                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );
}

export default VolunteerDashboard;
