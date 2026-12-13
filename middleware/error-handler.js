import {ApiError} from '../errors/ApiError.js'
export function errorHandler(err, req, res, next){
    let error = err
    if(!(err instanceof ApiError)){
        const statusCode = err.statusCode || 500
        const message = err.message || 'Internal Server Error'
        error = new ApiError(message, statusCode, false, err.stack)
    }
    console.log(error)

    const {statusCode, message} = error
    
    res.status(statusCode).json({
        statusCode,
        message
    })

}