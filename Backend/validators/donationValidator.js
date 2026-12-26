import { body } from "express-validator";

export const donationValidation = [

    body("foodName")
        .notEmpty()
        .withMessage("Food Name is required"),

    body("quantity")
        .isInt({ min: 1 })
        .withMessage("Quantity must be greater than 0"),

    body("category")
        .notEmpty()
        .withMessage("Category is required"),

    body("pickupLocation")
        .notEmpty()
        .withMessage("Pickup Location is required"),

    body("expiryDate")
        .isISO8601()
        .withMessage("Enter a valid expiry date")

];