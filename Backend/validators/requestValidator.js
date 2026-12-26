import { body } from "express-validator";

export const requestValidation = [

    body("foodType")
        .notEmpty()
        .withMessage("Food Type is required"),

    body("quantity")
        .isInt({ min: 1 })
        .withMessage("Quantity must be greater than 0"),

    body("address")
        .notEmpty()
        .withMessage("Address is required"),

    body("donationId")
        .optional({ checkFalsy: true })
        .isMongoId()
        .withMessage("Invalid donation reference")

];