import { Pool } from "pg";
import config from "../config/index.js";

export const pool = new Pool({
    connectionString: config.connectionString

})
export const initDb = async () => { 
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR NOT NULL,
            age INT,
            is_Active BOOLEAN DEFAULT true,
            role VARCHAR(20) DEFAULT 'user',
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );`
        )
        console.log("Database Connected")

        await pool.query(`
            CREATE TABLE IF NOT EXISTS profiles(
            id SERIAL PRIMARY KEY,
            user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
            bio TEXT,
            address TEXT,
            phone VARCHAR(5),
            gender VARCHAR(5),
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )`)
    }
    catch (error) { 
        console.log(error);
    }
}