import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

import sendEmail from "../utils/sendEmail.js";
import { welcomeTemplate } from "../templates/emailTemplates.js";

// =========================
// Register User
// =========================
export const register = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            phone,
            address,
            role
        } = req.body;
        

        // Check required fields
        if (!name || !email || !password || !phone || !address) {

            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });

        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: "Email already exists."
            });

        }

        // Encrypt password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({

            name,
            email,
            password: hashedPassword,
            phone,
            address,
            role

        });

        // Send Welcome Email
            await sendEmail(
                user.email,
                "Welcome to Food Donation System",
                welcomeTemplate(user.name)
            );

        res.status(201).json({

            success: true,
            message: "Registration Successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};

// =========================
// Login User
// =========================
export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(400).json({

                success: false,
                message: "Invalid Email or Password"

            });

        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(400).json({

                success: false,
                message: "Invalid Email or Password"

            });

        }

        const token = jwt.sign(

            {
                id: user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );

        res.status(200).json({

            success: true,
            message: "Login Successful",
            token,
            role: user.role,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};

// =========================
// Get Logged In User
// =========================
export const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id).select("-password");

        res.status(200).json({

            success: true,
            user

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};

// =========================
// Admin - Get All Users
// =========================
export const getAllUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};

// =========================
// Admin - Get User By ID
// =========================
export const getUserById = async (req, res) => {

    try {

        const user = await User.findById(req.params.id).select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User Not Found"

            });

        }

        res.status(200).json(user);

    } catch (error) {

        res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};

// =========================
// Admin - Update User Role
// =========================
export const updateUserRole = async (req, res) => {

    try {

        const { role } = req.body;

        const allowedRoles = ["donor", "beneficiary", "volunteer", "admin"];

        if (!role || !allowedRoles.includes(role)) {

            return res.status(400).json({

                success: false,
                message: "Role must be one of: donor, beneficiary, volunteer, admin"

            });

        }

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User Not Found"

            });

        }

        // Prevent an admin from locking themselves out by accident
        if (user._id.toString() === req.user._id.toString() && role !== "admin") {

            return res.status(400).json({

                success: false,
                message: "You cannot change your own admin role."

            });

        }

        user.role = role;

        await user.save();

        res.status(200).json({

            success: true,
            message: "User Role Updated Successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};

// =========================
// Admin - Delete User
// =========================
export const deleteUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User Not Found"

            });

        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,
            message: "User Deleted Successfully"

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: "Server Error"

        });

    }

};