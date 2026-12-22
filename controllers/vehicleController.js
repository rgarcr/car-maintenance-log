import { fetchYears, fetchMakesByYear, fetchModelsByYearMake, fetchVehicleId, fetchVehicle } from "../services/vehicleService.js"
export async function getYears(req, res) {
    const result= await fetchYears()
    res.status(200).json({years: result})
}

export async function getMakesByYear(req, res) {
    const result = await fetchMakesByYear(req.validated)
    res.status(200).json({makes: result})
}

export async function getModelsByYearMake(req, res) {
    const result = await fetchModelsByYearMake(req.validated)
    res.status(200).json({models: result})
}

export async function getVehicleId(req, res) {
    const result = await fetchVehicleId(req.validated)
    res.status(200).json(result)
}

export async function getVehicle(req, res) {
    const result = await fetchVehicle(req.validated)
    res.status(200).json(result)
}