import express from "express";

import {
    register,
    login,
    getProfile,
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser
} from "../controllers/authController.js";

import auth from "../middleware/auth.js";
import authorize from "../middleware/roleMiddleware.js";

import validate from "../middleware/validate.js";

import {

registerValidation,

loginValidation

} from "../validators/authValidator.js";

const router = express.Router();

/*
====================================================
Public Routes
====================================================
*/

// Register User
router.post(

"/register",

registerValidation,

validate,

register

);

// Login User
router.post(

"/login",

loginValidation,

validate,

login

);

/*
====================================================
Protected Routes
====================================================
*/

// Logged-in User Profile
router.get(
    "/profile",
    auth,
    getProfile
);

/*
====================================================
Admin Routes
====================================================
*/

// Get All Users
router.get(
    "/users",
    auth,
    authorize("admin"),
    getAllUsers
);

// Get User By ID
router.get(
    "/users/:id",
    auth,
    authorize("admin"),
    getUserById
);

// Update User Role
router.put(
    "/users/:id/role",
    auth,
    authorize("admin"),
    updateUserRole
);

// Delete User
router.delete(
    "/users/:id",
    auth,
    authorize("admin"),
    deleteUser
);

export default router;