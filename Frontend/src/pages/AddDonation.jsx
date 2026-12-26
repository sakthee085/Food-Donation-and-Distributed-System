import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function AddDonation() {

    const navigate = useNavigate();

    const [donation, setDonation] = useState({
        foodName: "",
        quantity: "",
        category: "",
        pickupLocation: "",
        expiryDate: ""
    });

    // New State for Image
    const [image, setImage] = useState(null);

    const handleChange = (e) => {
        setDonation({
            ...donation,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            let imageUrl = "";

            // Upload Image First
            if (image) {

                const formData = new FormData();
                formData.append("image", image);

                const upload = await API.post(
                    "/upload",
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data"
                        }
                    }
                );

                imageUrl = upload.data.image;
            }

            // Save Donation
            await API.post("/donations", {
                ...donation,
                foodImage: imageUrl
            });

            alert("Donation Added Successfully");

            navigate("/donor");

        } catch (err) {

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
                            Add Food Donation
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label>Food Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="foodName"
                                    value={donation.foodName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label>Quantity</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    name="quantity"
                                    value={donation.quantity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label>Category</label>

                                <select
                                    className="form-select"
                                    name="category"
                                    value={donation.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select</option>
                                    <option>Veg</option>
                                    <option>Non-Veg</option>
                                    <option>Bakery</option>
                                    <option>Fruits</option>
                                    <option>Dairy</option>
                                </select>

                            </div>

                            <div className="mb-3">
                                <label>Pickup Location</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="pickupLocation"
                                    value={donation.pickupLocation}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>Expiry Date</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="expiryDate"
                                    value={donation.expiryDate}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            {/* Food Image Upload */}

                            <div className="mb-3">

                                <label>Food Image</label>

                                <input
                                    type="file"
                                    className="form-control"
                                    accept="image/*"
                                    onChange={(e) => setImage(e.target.files[0])}
                                />

                            </div>

                            <button className="btn btn-success">
                                Submit Donation
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AddDonation;