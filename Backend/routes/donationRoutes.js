import express from "express";

import auth from "../middleware/auth.js";
import authorize from "../middleware/roleMiddleware.js";

import {
    addDonation,
    getAllDonations,
    getAvailableDonations,
    getDonationById,
    updateDonation,
    deleteDonation,
    getMyDonations
} from "../controllers/donationController.js";

import validate from "../middleware/validate.js";

import {

donationValidation

} from "../validators/donationValidator.js";

const router = express.Router();

/*
====================================
Donation Routes
====================================
*/

// Add Donation (Donor Only)
router.post(

"/",

auth,

authorize("donor"),

donationValidation,

validate,

addDonation

);

// Get Logged-in Donor Donations
router.get(
    "/my",
    auth,
    authorize("donor"),
    getMyDonations
);

// Get All Donations
router.get(
    "/",
    auth,
    getAllDonations
);

// Get Available Donations Only (Browse Donations page)
router.get(
    "/available",
    auth,
    getAvailableDonations
);

// Get Donation By ID
router.get(
    "/:id",
    auth,
    getDonationById
);

// Update Donation (owner donor, or admin)
router.put(
    "/:id",
    auth,
    authorize("donor", "admin"),
    updateDonation
);

// Delete Donation (owner donor, or admin)
router.delete(
    "/:id",
    auth,
    authorize("donor", "admin"),
    deleteDonation
);

export default router;