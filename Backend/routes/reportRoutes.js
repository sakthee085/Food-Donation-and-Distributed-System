import express from "express";

import auth from "../middleware/auth.js";
import authorize from "../middleware/roleMiddleware.js";

import {

    dashboardReport,

    donationReport,

    requestReport,

    monthlyReport

} from "../controllers/reportController.js";

const router = express.Router();

/*
==========================================
Dashboard Report
==========================================
*/

router.get(

    "/dashboard",

    auth,

    dashboardReport

);

/*
==========================================
Donation Report
==========================================
*/

router.get(

    "/donations",

    auth,

    authorize("admin"),

    donationReport

);

/*
==========================================
Request Report
==========================================
*/

router.get(

    "/requests",

    auth,

    authorize("admin"),

    requestReport

);

/*
==========================================
Monthly Report
==========================================
*/

router.get(

    "/monthly",

    auth,

    authorize("admin"),

    monthlyReport

);

export default router;