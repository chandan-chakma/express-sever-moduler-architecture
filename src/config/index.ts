import dotenv from "dotenv"
import path from "path"
dotenv.config({
    path:path.resolve(process.cwd(),'.env')
})

const config={
    port :process.env.port,
    connectionString: process.env.DATABASE_URL as string,
    jwt_secret: process.env.JWT_SECRET as string,
    refresh_secret: process.env.REFRESH_SECRET as string
    
};

export default config