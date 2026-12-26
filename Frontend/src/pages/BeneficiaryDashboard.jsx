import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import RequestCard from "../components/RequestCard";
import API from "../services/api";
import React from "react";

function BeneficiaryDashboard() {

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

    return (

        <div className="container-fluid">

            <div className="row">

                <div className="col-md-2 p-0">
                    <Sidebar />
                </div>

                <div className="col-md-10 p-4">

                    <h2 className="page-title">
                        Beneficiary Dashboard
                    </h2>

                    <div className="row">

                        <div className="col-md-4">

                            <div className="dashboard-card bg-primary">

                                <h4>Total Requests</h4>

                                <h2>
                                    {requests.length}
                                </h2>

                            </div>

                        </div>

                    </div>

                    <hr />

                    <h4>Your Requests</h4>

                    {

                        requests.length === 0 ?

                        <div className="alert alert-warning">
                            No Requests Available
                        </div>

                        :

                        requests.map((item) => (

                            <RequestCard
                                key={item._id}
                                request={item}
                            />

                        ))

                    }

                </div>

            </div>

        </div>

    );
}

export default BeneficiaryDashboard;