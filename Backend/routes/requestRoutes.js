import express from "express";

import auth from "../middleware/auth.js";
import authorize from "../middleware/roleMiddleware.js";

import {
    createRequest,
    getAllRequests,
    getMyRequests,
    getRequestById,
    assignVolunteer,
    updateRequestStatus,
    deleteRequest
} from "../controllers/requestController.js";

import validate from "../middleware/validate.js";

import {

requestValidation

} from "../validators/requestValidator.js";

const router = express.Router();

/*
==========================================
Beneficiary Routes
==========================================
*/

// Create Food Request
router.post(

"/",

auth,

authorize("beneficiary"),

requestValidation,

validate,

createRequest

);

// Get Logged-in Beneficiary Requests
router.get(
    "/my",
    auth,
    authorize("beneficiary"),
    getMyRequests
);

/*
==========================================
Common Routes
==========================================
*/

// View All Requests
router.get(
    "/",
    auth,
    getAllRequests
);

// View Single Request
router.get(
    "/:id",
    auth,
    getRequestById
);

/*
==========================================
Volunteer Routes
==========================================
*/

// Accept Request
router.put(
    "/:id/assign",
    auth,
    authorize("volunteer"),
    assignVolunteer
);

// Update Delivery Status
router.put(
    "/:id",
    auth,
    authorize("volunteer", "admin"),
    updateRequestStatus
);

/*
==========================================
Admin Routes
==========================================
*/

// Delete Request
router.delete(
    "/:id",
    auth,
    authorize("admin"),
    deleteRequest
);

export default router;