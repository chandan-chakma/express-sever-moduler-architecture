import type { NextFunction, Request, Response } from "express";
import { runInNewContext } from "node:vm";

const auth = (req: Request, res: Response, next: NextFunction) => { 
    // console.log("header:", req.headers.authorization)
    const token = req.headers.authorization;
    // console.log(token)
    if (!token) { 
        res.status(401).json({
            success: false,
            message:"Unauthorize access"
        })
    }
    console.log('this is protecte router');
    next();

}

export default auth