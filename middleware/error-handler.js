import {ApiError} from '../errors/ApiError.js'
export function errorHandler(err, req, res, next){
    console.error(err)

    if(!(err instanceof ApiError)){
        return res.status(500).json({statusCode: 500, message: 'Internal Server Error'})
    }

    const {statusCode, message} = err
    
    res.status(statusCode).json({
        statusCode,
        message
    })

}