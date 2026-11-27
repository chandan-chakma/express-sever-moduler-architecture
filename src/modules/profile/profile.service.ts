import { pool } from "../../db/index.js";

const createProfileIntoDB = async (payload: any) => { 
    const { user_id, bio, address, phone, gender } = payload;
    const user = pool.query(`
        SELECT *FROM users where id=$1
        `, [user_id]);
    if ((await user).rowCount == 0) {
        throw new Error("user Not exist") 
    }
    const result = await pool.query(`
        INSERT INTO profiles(user_id,bio,address,phone,gender)
         Values($1,$2,$3,$4,$5) RETURNING *
        `, [user_id, bio, address, phone, gender])
    return result;

}
export const profileService = {
    createProfileIntoDB
}