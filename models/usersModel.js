//import pool
import pool from "../db/db.js"

export class userRepository {
    static async registerUser(username, email, firstname, lastname, password) {
        await pool.query(`INSERT INTO users (username, email, first_name, last_name, password)
             VALUES ($1, $2, $3, $4, $5)`, [username, email, firstname, lastname, password])
    }

    static async getUserByEmailOrUsername(username, email){
        const res = await pool.query('SELECT public_id FROM users WHERE username = $1 or email = $2', [username, email])
        return res.rows[0]
    }

    static async findUserAuth(identifier){
        const res = await pool.query(`SELECT public_id, password FROM users WHERE username = $1 or email = $1`, [identifier])
        return res.rows[0]
    }
  
}

