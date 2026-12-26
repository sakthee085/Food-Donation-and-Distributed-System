import User from "../models/User.js";
import Donation from "../models/Donation.js";
import Request from "../models/Request.js";

// ==========================================
// Dashboard Statistics
// ==========================================
export const dashboardReport = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalDonations = await Donation.countDocuments();

        const totalRequests = await Request.countDocuments();

        const completedDeliveries = await Request.countDocuments({
            status: "Delivered"
        });

        const pendingRequests = await Request.countDocuments({
            status: "Pending"
        });

        const assignedRequests = await Request.countDocuments({
            status: "Assigned"
        });

        const availableDonations = await Donation.countDocuments({
            status: "Available"
        });

        const collectedDonations = await Donation.countDocuments({
            status: "Collected"
        });

        const deliveredDonations = await Donation.countDocuments({
            status: "Delivered"
        });

        res.status(200).json({

            users: totalUsers,

            donations: totalDonations,

            requests: totalRequests,

            completed: completedDeliveries,

            pending: pendingRequests,

            assigned: assignedRequests,

            availableDonations,

            collectedDonations,

            deliveredDonations

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Donation Report
// ==========================================
export const donationReport = async (req, res) => {

    try {

        const donations = await Donation.find()

            .populate("donorId", "name email")

            .sort({ createdAt: -1 });

        res.status(200).json(donations);

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Request Report
// ==========================================
export const requestReport = async (req, res) => {

    try {

        const requests = await Request.find()

            .populate("beneficiaryId", "name email")

            .populate("volunteerId", "name")

            .sort({ createdAt: -1 });

        res.status(200).json(requests);

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ==========================================
// Monthly Summary
// ==========================================
export const monthlyReport = async (req, res) => {

    try {

        const donations = await Donation.aggregate([

            {

                $group: {

                    _id: {

                        month: {

                            $month: "$createdAt"

                        }

                    },

                    total: {

                        $sum: 1

                    }

                }

            },

            {

                $sort: {

                    "_id.month": 1

                }

            }

        ]);

        res.status(200).json(donations);

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};