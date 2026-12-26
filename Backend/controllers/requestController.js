import Request from "../models/Request.js";
import Donation from "../models/Donation.js";
import User from "../models/User.js";

import sendEmail from "../utils/sendEmail.js";

import {
    requestAcceptedTemplate,
    deliveryCompletedTemplate
} from "../templates/emailTemplates.js";
// ==========================================
// Create Food Request
// ==========================================
export const createRequest = async (req, res) => {

    try {

        const {
            foodType,
            quantity,
            address,
            donationId
        } = req.body;

        if (!foodType || !quantity || !address) {

            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });

        }

        let donation = null;

        // If this request was created by claiming a specific donation
        // from the Browse Donations page, make sure it's still up for grabs.
        if (donationId) {

            donation = await Donation.findById(donationId);

            if (!donation) {

                return res.status(404).json({
                    success: false,
                    message: "Donation Not Found"
                });

            }

            if (donation.status !== "Available") {

                return res.status(400).json({
                    success: false,
                    message: "This donation has already been claimed by someone else."
                });

            }

        }

        const request = await Request.create({

            beneficiaryId: req.user._id,

            donationId: donation ? donation._id : null,

            foodType,

            quantity,

            address,

            status: "Pending"

        });

        // Take the donation off the Browse Donations list immediately
        // so two beneficiaries can't claim the same food.
        if (donation) {

            donation.status = "Assigned";

            await donation.save();

        }

        res.status(201).json({

            success: true,

            message: "Food Request Submitted Successfully",

            request

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Get All Requests
// ==========================================
export const getAllRequests = async (req, res) => {

    try {

        const requests = await Request.find()

            .populate("beneficiaryId", "name email phone")

            .populate("volunteerId", "name phone")

            .populate("donationId", "foodName pickupLocation")

            .sort({ createdAt: -1 });

        res.status(200).json(requests);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Get Logged-in Beneficiary Requests
// ==========================================
export const getMyRequests = async (req, res) => {

    try {

        const requests = await Request.find({

            beneficiaryId: req.user._id

        }).sort({ createdAt: -1 });

        res.status(200).json(requests);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Get Request By ID
// ==========================================
export const getRequestById = async (req, res) => {

    try {

        const request = await Request.findById(req.params.id)

            .populate("beneficiaryId", "name email")

            .populate("volunteerId", "name");

        if (!request) {

            return res.status(404).json({

                success: false,

                message: "Request Not Found"

            });

        }

        res.status(200).json(request);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Volunteer Accept Request
// ==========================================

export const assignVolunteer = async (req, res) => {

    try {

        const request = await Request.findById(req.params.id);

        if (!request) {

            return res.status(404).json({

                success: false,

                message: "Request Not Found"

            });

        }

        request.volunteerId = req.user._id;

        request.status = "Assigned";

        await request.save();

        // Send Email to Beneficiary
        const beneficiary = await User.findById(request.beneficiaryId);

        if (beneficiary) {

            try {

                await sendEmail(
                    beneficiary.email,
                    "Food Request Accepted",
                    requestAcceptedTemplate()
                );

            } catch (emailError) {

                console.log("Email Error:", emailError.message);

            }

        }

        res.status(200).json({

            success: true,

            message: "Request Assigned Successfully",

            request

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Update Request Status
// ==========================================
export const updateRequestStatus = async (req, res) => {

    try {

        const request = await Request.findById(req.params.id);

        if (!request) {

            return res.status(404).json({

                success: false,

                message: "Request Not Found"

            });

        }

        // Update Status
        request.status = req.body.status;

        await request.save();

        // Keep the linked donation's status in sync with its request,
        // so the donor/admin side reflects what actually happened.
        if (request.donationId) {

            if (request.status === "Delivered") {

                await Donation.findByIdAndUpdate(request.donationId, {
                    status: "Delivered"
                });

            }

            // If the volunteer/admin rejects the request, free the donation
            // back up so another beneficiary can claim it.
            if (request.status === "Rejected") {

                await Donation.findByIdAndUpdate(request.donationId, {
                    status: "Available"
                });

            }

        }

        // Send Email when Food is Delivered
        if (request.status === "Delivered") {

            const beneficiary = await User.findById(request.beneficiaryId);

            if (beneficiary) {

                try {

                    await sendEmail(
                        beneficiary.email,
                        "Food Delivered Successfully",
                        deliveryCompletedTemplate()
                    );

                } catch (emailError) {

                    console.log("Email Error:", emailError.message);

                }

            }

        }

        res.status(200).json({

            success: true,

            message: "Status Updated",

            request

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Delete Request
// ==========================================
export const deleteRequest = async (req, res) => {

    try {

        const request = await Request.findById(req.params.id);

        if (!request) {

            return res.status(404).json({

                success: false,

                message: "Request Not Found"

            });

        }

        await Request.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,

            message: "Request Deleted Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};