import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

function AdminDonations() {

    const [donations, setDonations] = useState([]);

    useEffect(() => {

        loadDonations();

    }, []);

    const loadDonations = async () => {

        try {

            const res = await API.get("/donations");

            setDonations(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const removeDonation = async (id) => {

        if (!window.confirm("Delete this donation? This cannot be undone.")) {

            return;

        }

        try {

            await API.delete(`/donations/${id}`);

            loadDonations();

        }

        catch (err) {

            alert(err.response?.data?.message || "Could not delete donation");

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
                        Manage Donations
                    </h2>

                    <table className="table table-bordered">

                        <thead>

                            <tr>
                                <th>Food</th>
                                <th>Donor</th>
                                <th>Quantity</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {

                                donations.map((d) => (

                                    <tr key={d._id}>

                                        <td>{d.foodName}</td>

                                        <td>{d.donorId?.name || "—"}</td>

                                        <td>{d.quantity}</td>

                                        <td>{d.status}</td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => removeDonation(d._id)}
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

export default AdminDonations;
