import Donation from "../models/Donation.js";
import sendEmail from "../utils/sendEmail.js";
import {
donationAssignedTemplate

} from "../templates/emailTemplates.js";

import User from "../models/User.js";

// =========================================
// Add Donation
// =========================================
export const addDonation = async (req, res) => {

    try {

        const {
            foodName,
            quantity,
            category,
            pickupLocation,
            expiryDate,
            foodImage
        } = req.body;

        if (
            !foodName ||
            !quantity ||
            !category ||
            !pickupLocation ||
            !expiryDate
        ) {

            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });

        }

        const donation = await Donation.create({

            donorId: req.user._id,

            foodName,

            quantity,

            category,

            pickupLocation,

            expiryDate,

            foodImage,

            status: "Available"

        });

        res.status(201).json({

            success: true,
            message: "Donation Added Successfully",

            donation

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// =========================================
// Get All Donations
// =========================================
export const getAllDonations = async (req, res) => {

    try {

        const donations = await Donation.find()

            .populate("donorId", "name email phone")

            .sort({ createdAt: -1 });

        res.status(200).json(donations);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// =========================================
// Get Available Donations (for beneficiaries to browse & claim)
// =========================================
export const getAvailableDonations = async (req, res) => {

    try {

        const donations = await Donation.find({ status: "Available" })

            .populate("donorId", "name phone")

            .sort({ createdAt: -1 });

        res.status(200).json(donations);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// =========================================
// Get Donation By ID
// =========================================
export const getDonationById = async (req, res) => {

    try {

        const donation = await Donation.findById(req.params.id)

            .populate("donorId", "name email phone");

        if (!donation) {

            return res.status(404).json({

                success: false,

                message: "Donation Not Found"

            });

        }

        res.status(200).json(donation);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// =========================================
// Update Donation
// =========================================
export const updateDonation = async (req, res) => {

    try {

        const donation = await Donation.findById(req.params.id);

        if (!donation) {

            return res.status(404).json({

                success: false,

                message: "Donation Not Found"

            });

        }

        const isOwner = donation.donorId.toString() === req.user._id.toString();

        if (!isOwner && req.user.role !== "admin") {

            return res.status(403).json({

                success: false,

                message: "You can update only your own donations."

            });

        }

        const updatedDonation = await Donation.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        // Send Email if Donation is Assigned
        if (updatedDonation.status === "Assigned") {

            const donor = await User.findById(updatedDonation.donorId);

            if (donor) {

                try {

                    await sendEmail(
                        donor.email,
                        "Donation Assigned",
                        donationAssignedTemplate(updatedDonation.foodName)
                    );

                } catch (emailError) {

                    console.log("Email Error:", emailError.message);

                }

            }

        }

        res.status(200).json({

            success: true,

            message: "Donation Updated Successfully",

            donation: updatedDonation

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// =========================================
// Delete Donation
// =========================================
export const deleteDonation = async (req, res) => {

    try {

        const donation = await Donation.findById(req.params.id);

        if (!donation) {

            return res.status(404).json({

                success: false,

                message: "Donation Not Found"

            });

        }

        const isOwner = donation.donorId.toString() === req.user._id.toString();

        if (!isOwner && req.user.role !== "admin") {

            return res.status(403).json({

                success: false,

                message: "You can delete only your own donations."

            });

        }

        await Donation.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,

            message: "Donation Deleted Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// =========================================
// Get Logged-in Donor Donations
// =========================================
export const getMyDonations = async (req, res) => {

    try {

        const donations = await Donation.find({

            donorId: req.user._id

        }).sort({ createdAt: -1 });

        res.status(200).json(donations);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};
