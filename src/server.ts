import app from "./app.js";
import config from "./config/index.js";
import { initDb } from "./db/index.js";

const main = async () => { 
    
initDb();

app.listen(config, () => { 
    console.log(`xample app listening successfully ${config.port}`)
})
}
main()