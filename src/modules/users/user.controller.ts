import type { Request, Response } from "express";
// import { pool } from "../../db/index.js";
import { userService } from "./user.service.js";

const createUser=async(req: Request, res: Response) => { 
    // console.log(req.body);
    // const body = req.body;
    try {
        const result = await userService.createUserIntoDB(req.body);

        // console.log(result)
        res.status(201).json({
            success: true,
            message: 'USER CREATED',
            data: result.rows[0]
        });
    }
    catch (error:any) { 
        res.status(500).json({
            success: false,
            message: error?.message,
            error:error
        });
        
    }
    
}

const getAllUser=async (req: Request, res: Response) => { 
    try {
        const result = await userService.getAllUsersFromDB();

        res.status(200).json({
            success: true,
            message: 'user retrived successfully',
            data:result.rows
        })
        console.log(result);


    } catch (error:any) { 
        res.status(500).json({
            success: false,
            message: error?.message,
            error:error
        })

    }
}


const getSingleUser = async (req: Request, res: Response) => { 
    try {
        const id = req.params.id;
        const result= await userService.getSingleUserFromDB(id as string)
       
        // console.log(result)
        if (result.rowCount === 0) { 
            res.status(404).json({
                success: false,
                message:'User not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'User retrive succesfully',
            data:result.rows[0]
        })

    } catch (error:any) { 
        res.status(500).json({
            success: false,
            message:error?.message,
            error:error
        })
    }

}

const updateUser =async (req: Request, res: Response) => { 
    try {
        const id = req.params.id;
        const result = await userService.updateUserFromDB(req.body,id as string)
        // console.log(result);
        if (result.rowCount === 0) { 
            res.status(404).json({
                success: false,
                message:'User not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Usere update Successfully',
            data:result.rows[0]
        })

    } catch (error:any) { 
        res.status(500).json({
            success: true,
            message: error?.message,
            error:error
            
        })
    }
}
const deleteUser = async (req: Request, res: Response) => { 
    try {
        const { id } = req.params;
        const result = await userService.deleteUserFormDB(id as string)
        // console.log(result)
        if (result.rowCount === 0) { 
            res.status(404).json({
                success: false,
                message:'User not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'User Delete Successfully',
        })

    } catch (error:any) { 
        res.status(500).json({
            success: false,
            message: error?.message,
            error:error
        })
    }
}
export const userController = {
    createUser,
    getAllUser,
    getSingleUser,
    updateUser,
    deleteUser
}