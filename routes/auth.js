import express from "express";
import { registerUser } from "../controllers/authController.js";
import { validateRegister } from "../middleware/validateAuth.js";
export const authRouter = express.Router();

authRouter.post("/register", validateRegister ,registerUser)

authRouter.post("/login", (req, res, next)=> {
    console.log("login route test")
    res.send("login route test")
})

authRouter.delete("/logout", (req, res, next)=> {
    console.log("logout route test")
    res.send("logout route test")
})
