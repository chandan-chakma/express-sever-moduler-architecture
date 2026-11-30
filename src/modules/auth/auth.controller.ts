import type { Request, Response } from "express";
import { authService } from "./auth.service.js";
import sendResponse from "../../utils/sendResponse.js";

const loginUser = async(req: Request, res: Response) => { 
    try {
        const result = await authService.loginUserIntoDB(req.body);

        const { refreshToken } = result;
        res.cookie("refreshToken", refreshToken,{
            secure: false,
            httpOnly: true,
            sameSite: "lax",
            // maxAge:
            path: "/",
            domain:'localhost',
        })
        // return result;
        // res.status(200).json({
        //     success: true,
        //     message: 'user login succesfully',
        //     data:result
        // })
        sendResponse(res, {
            statusCode:200,
            success: true,
            message: 'user login succesfully',
            data:result
        })

    } catch (error:any) { 
        // res.status(500).json({
        //     success: false,
        //     message: error?.message,
        //     error: error
        // })
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error?.message,
            error: error
        })
    }
   
}

const generateToken = async(req: Request, res: Response) => { 
    try {
        const result = await authService.generateAccessToken(req.cookies.refreshToken);
        // console.log(req.cookies.refreshToken)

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
    loginUser,
    generateToken
}