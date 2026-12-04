import express from "express";

export const authRouter = express.Router();

authRouter.post("/register", (req, res)=> {
    console.log("register route test")
    res.send("register route test")
})

authRouter.post("/login", (req, res)=> {
    console.log("login route test")
    res.send("login route test")
})

authRouter.delete("/logout", (req, res)=> {
    console.log("logout route test")
    res.send("logout route test")
})
