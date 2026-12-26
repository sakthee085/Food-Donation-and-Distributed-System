import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

function BrowseDonations() {

    const navigate = useNavigate();

    const [donations, setDonations] = useState([]);

    useEffect(() => {

        loadDonations();

    }, []);

    const loadDonations = async () => {

        try {

            const res = await API.get("/donations/available");

            setDonations(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    // Send the donor's details over to the Request Food form, pre-filled,
    // so the beneficiary only needs to confirm quantity + delivery address.
    const claimDonation = (donation) => {

        navigate("/request-food", {

            state: {
                donationId: donation._id,
                foodType: donation.foodName,
                quantity: donation.quantity
            }

        });

    };

    return (

        <div className="container-fluid">

            <div className="row">

                <div className="col-md-2 p-0">
                    <Sidebar />
                </div>

                <div className="col-md-10 p-4">

                    <h2 className="page-title">
                        Browse Available Donations
                    </h2>

                    {

                        donations.length === 0 ?

                        <div className="alert alert-warning">
                            No Donations Available Right Now
                        </div>

                        :

                        donations.map((item) => (

                            <div className="card shadow-sm mb-3" key={item._id}>

                                <div className="card-body">

                                    {

                                        item.foodImage &&

                                        <img
                                            src={item.foodImage}
                                            alt={item.foodName}
                                            className="card-img-top mb-2"
                                            height="200"
                                        />

                                    }

                                    <h5>{item.foodName}</h5>

                                    <p>
                                        <strong>Quantity :</strong> {item.quantity}
                                    </p>

                                    <p>
                                        <strong>Category :</strong> {item.category}
                                    </p>

                                    <p>
                                        <strong>Pickup Location :</strong> {item.pickupLocation}
                                    </p>

                                    <p>
                                        <strong>Expiry :</strong> {new Date(item.expiryDate).toLocaleDateString()}
                                    </p>

                                    {

                                        item.donorId &&

                                        <p>
                                            <strong>Donor :</strong> {item.donorId.name}
                                        </p>

                                    }

                                    <button
                                        className="btn btn-success"
                                        onClick={() => claimDonation(item)}
                                    >
                                        Request This
                                    </button>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}

export default BrowseDonations;
