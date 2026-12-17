//import pool
import pool from "../db/db.js"

export class userRepository {
    //register user
    static async registerUser(username, email, firstname, lastname, password) {
        await pool.query(`INSERT INTO users (username, email, first_name, last_name, password)
             VALUES ($1, $2, $3, $4, $5)`, [username, email, firstname, lastname, password])

    }

    static async getUserByEmailOrUsername(username, email){
        const res = await pool.query('SELECT public_id FROM users WHERE username = $1 or email = $2', [username, email])
        return res.rows[0]
    }


    static async findUserPassword(public_id){
        const res = await pool.query('SELECT password FROM users WHERE public_id = $1', [public_id])
        return res.rows[0]
    }
  
}

