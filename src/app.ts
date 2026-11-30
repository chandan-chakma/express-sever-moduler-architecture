import express, { type Application, type Request, type Response } from 'express';
import fs from "fs"
import cors from "cors";
import cookieParser from "cookie-parser";
import { runInNewContext } from 'node:vm';
const app:Application = express();
const port = 3000;
import {pool } from './db/index.js';
import { userRoute } from './modules/users/user.route.js';
import { profileRoute } from './modules/profile/profile.route.js';
import { authRoute } from './modules/auth/auth.route.js';
import logger from './middleware/logger.js';
import globalErrorHandler from './middleware/globalErrorHandler.js';
const corsOptions = {
    origin: ["http://localhost:3000"],
    optionsSuccessStatus:200,
}
app.use(express.json())
app.use(logger) //loging
app.use(cors(corsOptions))
app.use(cookieParser());
// const pool = new Pool({
//     connectionString: config.connectionString

// })
// // console.log(pool)

// const initDb = async () => { 
    // try {
    //     await pool.query(`
    //         CREATE TABLE IF NOT EXISTS users(
    //         id SERIAL PRIMARY KEY,
    //         name VARCHAR(255),
    //         email VARCHAR(255) UNIQUE NOT NULL,
    //         password VARCHAR NOT NULL,
    //         age INT,
    //         is_Active BOOLEAN DEFAULT true,
    //         created_at TIMESTAMP DEFAULT NOW(),
    //         updated_at TIMESTAMP DEFAULT NOW()
    //     );`
    //     )
    //     console.log("Database Connected")
    // }
    // catch (error) { 
    //     console.log(error);
    // }
// }

// Global Error Handling Middleware

app.get('/', (req:Request, res: Response) => { 
    // console.log('server is oppent');
    // res.send('hello workd'
    // console.log(req);
    

    res.status(200).json({
        success: true,
        message: 'this a usere test api',
        author:'ph'
    });
})



app.use('/api/v1/users', userRoute)
app.use('/api/v1/profiles', profileRoute);
app.use('/api/v1/auth',authRoute)


app.use(globalErrorHandler)

// app.get('/api/v1/users', async (req: Request, res: Response) => { 
//     try {
//         const result = await pool.query(`
//             SELECT * FROM users
//             `)

//         res.status(200).json({
//             success: true,
//             message: 'user retrived successfully',
//             data:result.rows
//         })
//         console.log(result);


//     } catch (error:any) { 
//         res.status(500).json({
//             success: false,
//             message: error?.message,
//             error:error
//         })

//     }
// })

// app.get('/api/v1/users/:id', async (req: Request, res: Response) => { 
//     try {
//         const { id } = req.params;
//         const result = await pool.query(`
//             SELECT * FROM users
//             WHERE ID =$1
//             `,
//             [id])
//         // console.log(result)
//         if (result.rowCount === 0) { 
//             res.status(404).json({
//                 success: false,
//                 message:'User not found'
//             })
//         }
//         res.status(200).json({
//             success: true,
//             message: 'User retrive succesfully',
//             data:result.rows[0]
//         })

//     } catch (error:any) { 
//         res.status(500).json({
//             success: false,
//             message:error?.message,
//             error:error
//         })
//     }
    

// })

// app.put('/api/v1/users/:id', async (req: Request, res: Response) => { 
//     try {
//         const id = req.params.id;
//         const {name,password,email,age,is_Active} =req.body
//         const result = await pool.query(`
//             UPDATE users
//             SET
//             name =COALESCE($1,name),
//             password =COALESCE($2,password),
//             age =COALESCE($3,age),
//             is_Active =COALESCE($4,is_Active),
//             updated_at=NOW()
//             WHERE id=$5 RETURNING *
//             `, [name ?? null, password ?? null, age ?? null, is_Active ?? false, id])
//         // console.log(result);
//         if (result.rowCount === 0) { 
//             res.status(404).json({
//                 success: false,
//                 message:'User not found'
//             })
//         }
//         res.status(200).json({
//             success: true,
//             message: 'Usere update Successfully',
//             data:result.rows[0]
//         })

//     } catch (error:any) { 
//         res.status(500).json({
//             success: true,
//             message: error?.message,
//             error:error
            
//         })
//     }
// })

// app.delete('/api/v1/users/:id', async (req: Request, res: Response) => { 
//     try {
//         const { id } = req.params;
//         const result = await pool.query(`
//             DELETE FROM users
//             WHERE ID=$1
//             `, [id])
//         // console.log(result)
//         if (result.rowCount === 0) { 
//             res.status(404).json({
//                 success: false,
//                 message:'User not found'
//             })
//         }
//         res.status(200).json({
//             success: true,
//             message: 'User Delete Successfully',
//         })

//     } catch (error:any) { 
//         res.status(500).json({
//             success: false,
//             message: error?.message,
//             error:error
//         })
//     }
// })

export default app

