export class ApiError extends Error{
    constructor(message, statusCode, isOperational=true, stack=''){
        super(message)
        this.statusCode = statusCode
        this.isOperational = isOperational
        this.stack = stack ? stack : Error.captureStackTrace(this, this.constructor)
    }
}