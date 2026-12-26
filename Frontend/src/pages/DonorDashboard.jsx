import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import DonationCard from "../components/DonationCard";
import API from "../services/api";
import React from "react";

function DonorDashboard() {

    const [donations, setDonations] = useState([]);

    useEffect(() => {
        fetchDonations();
    }, []);

    const fetchDonations = async () => {
        try {
            const res = await API.get("/donations");
            setDonations(res.data);
        } catch (err) {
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
                        Donor Dashboard
                    </h2>

                    <div className="row mb-4">

                        <div className="col-md-4">

                            <div className="dashboard-card bg-success">

                                <h4>
                                    Total Donations
                                </h4>

                                <h2>
                                    {donations.length}
                                </h2>

                            </div>

                        </div>

                    </div>

                    <h4>Your Donations</h4>

                    {
                        donations.length === 0 ?

                        <div className="alert alert-info">
                            No Donations Found
                        </div>

                        :

                        donations.map((item) => (
                            <DonationCard
                                key={item._id}
                                donation={item}
                            />
                        ))
                    }

                </div>

            </div>

        </div>

    );
}

export default DonorDashboard;