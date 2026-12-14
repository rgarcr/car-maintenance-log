import pool from "../db/db.js"

export class vehicleModelRepository {
    static async findAllYears() {
        const res = await pool.query(`SELECT DISTINCT year FROM vehicle_models ORDER BY year DESC`)
        return res.rows
    }

    static async findMakesByYear(year) {
        const res = await pool.query(`SELECT DISTINCT make FROM vehicle_models WHERE year = $1 ORDER BY make`, [year])
        return res.rows;
    }

    static async findModelsByYearAndMake(year, make) {
        const res = await pool.query(`SELECT model FROM vehicle_models WHERE year = $1 AND make ILIKE $2 ORDER BY year`, [year, make])
        return res.rows;
    }


    static async findVehicleIdByYearMakeModel(year, make, model) {
        const res = await pool.query(`SELECT id FROM vehicle_models WHERE year = $1 AND make ILIKE $2 AND model ILIKE $3`, [year, make, model])
        return res.rows[0];
    }

    static async findVehicleById(id) {
        const res = await pool.query(`SELECT * FROM vehicle_models WHERE id = $1`, [id])
        return res.rows[0];
    }

}


