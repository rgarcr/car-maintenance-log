import express from "express";
import {authenticateToken} from "../middleware/validateAuth.js"
import { validateYear, validateYearMake, validateYearMakeModel, validateId } from "../middleware/validateVehicle.js";
import {getYears, getMakesByYear, getModelsByYearMake, getVehicleId, getVehicle} from "../controllers/vehicleController.js"

export const vehicleRouter = express.Router()

//years
vehicleRouter.get('/years', authenticateToken, getYears)

//makes
vehicleRouter.get('/makes', authenticateToken, validateYear, getMakesByYear)


//models
vehicleRouter.get('/models', authenticateToken, validateYearMake, getModelsByYearMake)


//vehcileid search
vehicleRouter.get('/match', authenticateToken, validateYearMakeModel, getVehicleId)


//vehcileid search
vehicleRouter.get('/vehcileid', authenticateToken, validateId, getVehicle)