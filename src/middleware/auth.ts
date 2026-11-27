import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config/index.js";
import { pool } from "../db/index.js";

const auth = async(req: Request, res: Response, next: NextFunction) => { 
    // console.log("header:", req.headers.authorization)
    const token = req.headers.authorization;
    // console.log(token)
    if (!token) { 
        res.status(401).json({
            success: false,
            message:"Unauthorize access"
        })
    }

    const decode = jwt.verify(token as string, config.jwt_secret) as JwtPayload

    // console.log(decode)
    const user = await pool.query(`
        SELECT * FROM users 
        WHERE email=$1
        `, [decode.email]
    )
    // console.log("user now some",user.rows[0])
    if (user.rowCount === 0) { 
        res.status(404).json({
            success: false,
            message:'User not found'
        })

    }
    if (!user.rows[0].is_active) { 
        res.status(403).json({
            success: false,
            message:'Forbidden'
        })

    }
        



    // console.log('this is protecte router');
    next();

}

export default auth