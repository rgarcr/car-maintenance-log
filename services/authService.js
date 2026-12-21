import "dotenv/config"
import { userRepository } from "../models/usersModel.js";
import { ApiError } from '../errors/ApiError.js'
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from 'jose'


export async function createUser({ username, email, firstname, lastname, password }) {
    const exists = await userRepository.getUserByEmailOrUsername(username, email)//model function to find user by username or by emal
    if (exists)
        throw new ApiError("username or email already in use", 409)

    const hashedPassword = await bcrypt.hash(password, 10);
    await userRepository.registerUser(username, email, firstname, lastname, hashedPassword)
    console.log('log account created')
}

export async function login({ identifier, password }) {
    //check if user exisits
    const userAuth = await userRepository.findUserAuth(identifier)

    if (!userAuth) 
        throw new ApiError("Invalid user credentials", 401)
    
    const isPasswordMatch = await bcrypt.compare(password, userAuth.password)

    if (!isPasswordMatch) 
        throw new ApiError("Invalid user credentials", 401)
    
    const user = userAuth.public_id
    const key = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET);
    const accessToken = await new SignJWT({user})
        .setProtectedHeader({alg: 'HS256'})
        .setIssuedAt()
        .setExpirationTime('10m')
        .sign(key)

    return {accessToken}

}
