import type { Request, Response } from "express";
import { authService } from "./auth.service.js";

const loginUser = async(req: Request, res: Response) => { 
    try {
        const result = await authService.loginUserIntoDB(req.body);
        // return result;
        res.status(200).json({
            success: true,
            message: 'user login succesfully',
            data:result
        })

    } catch (error:any) { 
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
   
}

export const authController = {
    loginUser
}