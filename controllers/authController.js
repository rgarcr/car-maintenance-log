import { createUser, login } from "../services/authService.js"

//register user
export async function registerUser(req, res) {
        await createUser(req.body)
        res.status(200).json({ message: "user created" })
}

//login user
export async function loginUser(req, res) {
        const result = await login(req.body)
        res.status(200).json({message: "user logged in", result})
        
}

//logout user
