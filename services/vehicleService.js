import { vehicleModelRepository } from "../models/vehicleModel.js"

//
export async function fetchYears() {
    const res = await vehicleModelRepository.findAllYears()
    console.log(res)
    return res.map(yearObj=> yearObj.year)

}

export async function fetchMakesByYear({ year }) {
    const res = await vehicleModelRepository.findMakesByYear(year)
    console.log(res)
    return res.map(makeObj=> makeObj.make)

}
export async function fetchModelsByYearMake({ year, make }) {
    const res = await vehicleModelRepository.findModelsByYearAndMake(year, make)
    console.log(res)
    return res.map(modelObj=> modelObj.model)
}
export async function fetchVehicleId({ year, make, model }) {
    const res = await vehicleModelRepository.findVehicleIdByYearMakeModel(year, make, model)
    console.log(res.id)
    return res
}

export async function fetchVehicle({id}) {
    const res = await vehicleModelRepository.findVehicleById(id)
    console.log(res)
    return {vehicle: res}
}
