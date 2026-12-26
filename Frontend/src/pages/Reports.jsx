import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

function Reports() {

    const [report, setReport] = useState({
        users: 0,
        donations: 0,
        requests: 0,
        completed: 0
    });

    useEffect(() => {

        loadReport();

    }, []);

    const loadReport = async () => {

        try {

            const res = await API.get("/reports/dashboard");

            setReport(res.data);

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

                        Reports

                    </h2>

                    <div className="row">

                        <div className="col-md-3">

                            <div className="dashboard-card bg-success">

                                <h5>Total Users</h5>

                                <h2>{report.users}</h2>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="dashboard-card bg-primary">

                                <h5>Donations</h5>

                                <h2>{report.donations}</h2>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="dashboard-card bg-warning">

                                <h5>Requests</h5>

                                <h2>{report.requests}</h2>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="dashboard-card bg-danger">

                                <h5>Completed</h5>

                                <h2>{report.completed}</h2>

                            </div>

                        </div>

                    </div>

                    <hr />

                    <table className="table table-bordered">

                        <thead>

                            <tr>

                                <th>Metric</th>

                                <th>Value</th>

                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Total Users</td>
                                <td>{report.users}</td>
                            </tr>

                            <tr>
                                <td>Total Donations</td>
                                <td>{report.donations}</td>
                            </tr>

                            <tr>
                                <td>Total Requests</td>
                                <td>{report.requests}</td>
                            </tr>

                            <tr>
                                <td>Completed Deliveries</td>
                                <td>{report.completed}</td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Reports;