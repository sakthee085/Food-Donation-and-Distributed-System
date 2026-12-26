import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

function AdminDashboard() {

    const [users, setUsers] = useState([]);
    const [donations, setDonations] = useState([]);
    const [requests, setRequests] = useState([]);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const userRes = await API.get("/auth/users");

            const donationRes = await API.get("/donations");

            const requestRes = await API.get("/requests");

            setUsers(userRes.data);

            setDonations(donationRes.data);

            setRequests(requestRes.data);

        }

        catch (err) {

            console.log(err);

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

                        Admin Dashboard

                    </h2>

                    <div className="row">

                        <div className="col-md-4">

                            <div className="dashboard-card bg-success">

                                <h4>Total Users</h4>

                                <h1>{users.length}</h1>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="dashboard-card bg-primary">

                                <h4>Total Donations</h4>

                                <h1>{donations.length}</h1>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="dashboard-card bg-danger">

                                <h4>Total Requests</h4>

                                <h1>{requests.length}</h1>

                            </div>

                        </div>

                    </div>

                    <hr />

                    <h3>Recent Donations</h3>

                    <table className="table table-striped">

                        <thead>

                            <tr>

                                <th>Food</th>

                                <th>Quantity</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                donations.slice(0,5).map((item)=>(

                                    <tr key={item._id}>

                                        <td>{item.foodName}</td>

                                        <td>{item.quantity}</td>

                                        <td>{item.status}</td>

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

export default AdminDashboard;