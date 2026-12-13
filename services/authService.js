import { userRepository } from "../models/usersModel.js";
import {ApiError} from '../errors/ApiError.js'

import bcrypt from "bcryptjs";

export async function createUser({username, email, firstname, lastname, password}){
    const exists = await userRepository.getUserByEmailOrUsername(username, email)//model function to find user by username or by emal
    if(exists)
        throw new ApiError("username or email already in use", 409)

    const hashedPassword = await bcrypt.hash(password, 10);
    await userRepository.registerUser(username, email, firstname, lastname, hashedPassword)
    console.log('log account created')
}

