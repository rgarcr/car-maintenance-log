//import pool
import pool from "../db/db.js"

export class userRepository {
    //register user
    static async registerUser(username, email, firstname, lastname, password) {
        await pool.query(`INSERT INTO users (username, email, first_name, last_name, password)
             VALUES ($1, $2, $3, $4, $5)`, [username, email, firstname, lastname, password])

    }

    static async getUserByEmailOrUsername(username, email){
        const res = await pool.query('SELECT * FROM users WHERE username = $1 or email = $2', [username, email])
        return res.rows[0];
    }

  
}

//For testing
//userRepository.getUserByEmailOrUsername("", 'test@gmail.com')
// await userRepository.registerUser('test-3', 'test-3@gmail.com', 'test-1', 'test-1', 'test')
// await userRepository.getAllUsers()