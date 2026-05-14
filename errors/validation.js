export class ValidationError extends Error {
    constructor(message, errors = []) {
        super(message);
        this.name = "ValidationError";
        this.status = 400; // HTTP status code for validation errors
        this.errors = errors; // Array of validation error details
    } 
}