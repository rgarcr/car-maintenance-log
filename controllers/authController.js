import { createUser } from "../services/authService.js"

//register user
export async function registerUser(req, res) {
        await createUser(req.body)
        res.status(200).json({ message: "user created" })
}

//login user


//logout user