import { body } from "express-validator";

export const registerValidation = [

    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 3 })
        .withMessage("Name must be at least 3 characters"),

    body("email")
        .isEmail()
        .withMessage("Enter a valid email"),

    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must contain at least 6 characters"),

    body("phone")
        .isLength({ min: 10, max: 10 })
        .withMessage("Phone number must contain exactly 10 digits")
        .isNumeric()
        .withMessage("Phone number must contain only digits"),

    body("address")
        .notEmpty()
        .withMessage("Address is required"),

    body("role")
        .isIn(["donor", "beneficiary", "volunteer", "admin"])
        .withMessage("Invalid role")

];

export const loginValidation = [

    body("email")
        .isEmail()
        .withMessage("Invalid Email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")

];