import { createUser } from "../services/authService.js"

//register user
export async function registerUser(req, res) {
    try {
        await createUser(req.body)
        res.status(200).json({ message: "user created" })
    }
    catch (error) {
        console.error("Failed to register user: ", error.message)
        res.status(500).json({ error: 'Registration failed. Please try again.' })
    }
}

//login user


//logout user