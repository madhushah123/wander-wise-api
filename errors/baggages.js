import { body } from "express-validator";
import { ValidationError } from "./validation.js";

export const createBaggageValidator = [
    body("name")
        .notEmpty()
        .withMessage("Name should not be empty")
        .trim(),
        .escape(),

        validate 
];