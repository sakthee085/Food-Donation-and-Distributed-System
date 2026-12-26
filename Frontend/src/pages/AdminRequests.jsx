import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

function AdminRequests() {

    const [requests, setRequests] = useState([]);

    useEffect(() => {

        loadRequests();

    }, []);

    const loadRequests = async () => {

        try {

            const res = await API.get("/requests");

            setRequests(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const removeRequest = async (id) => {

        if (!window.confirm("Delete this request? This cannot be undone.")) {

            return;

        }

        try {

            await API.delete(`/requests/${id}`);

            loadRequests();

        }

        catch (err) {

            alert(err.response?.data?.message || "Could not delete request");

        }

    };

    return (

        <div className="container-fluid">

            <div className="row">

                <div className="col-md-2 p-0">
                    <Sidebar />
                </div>

                <div className="col-md-10 p-4">

                    <h2 className="page-title">
                        Manage Requests
                    </h2>

                    <table className="table table-bordered">

                        <thead>

                            <tr>
                                <th>Food</th>
                                <th>Beneficiary</th>
                                <th>Volunteer</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {

                                requests.map((r) => (

                                    <tr key={r._id}>

                                        <td>{r.foodType}</td>

                                        <td>{r.beneficiaryId?.name || "—"}</td>

                                        <td>{r.volunteerId?.name || "—"}</td>

                                        <td>{r.status}</td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => removeRequest(r._id)}
                                            >
                                                Delete
                                            </button>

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

export default AdminRequests;
