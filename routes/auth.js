import express from "express";
import { registerUser, loginUser, test } from "../controllers/authController.js";
import { validateRegister, validateLogin, authenticateToken } from "../middleware/validateAuth.js";
export const authRouter = express.Router();

authRouter.post("/register", validateRegister ,registerUser)
authRouter.post("/login", validateLogin, loginUser)

authRouter.delete("/logout", (req, res)=> {
    console.log("logout route test")
    res.send("logout route test")
})
