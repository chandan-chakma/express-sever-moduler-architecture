import { response, type Request } from "express";
import { profileService } from "./profile.service.js";

const createProfile = async (req: Request, res = response) => {
    try {
        const result = await profileService.createProfileIntoDB(req.body)
       
        res.status(201).json({
            success: true,
            message: 'profile created successfully',
            data:result.rows[0]
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
}
export const profileController = {
    createProfile
}