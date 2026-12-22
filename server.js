import express from 'express'
import "dotenv/config"
import{authRouter} from "./routes/auth.js"
import {vehicleRouter} from "./routes/vehicle.js"
import {errorHandler} from "./middleware/error-handler.js"

const PORT = process.env.PORT || 8080
const app = express()
app.use(express.json())


app.use("/auth", authRouter)
app.use("/vehicle", vehicleRouter)
app.use(errorHandler)

app.listen(PORT, ()=>{
    console.log(`server running at Port http:/localhost:${PORT}`)
}).on('error', (err)=>{
    console.error("Failed to start server", err)
})