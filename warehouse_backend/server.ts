// 🔴🔴🔴 ENTRY POINT: THIS FILE STARTS THE SERVER 🔴🔴🔴

import app from "./app.js"
import dotenv from 'dotenv';
dotenv.config();

const port: number = 3000;
const hostname: string = "0.0.0.0";

//per i form HTML 
//<form> method="post" actions="/api/supplies_list" </form>
//app.use(express.urlencoded({extended: false}));

app.listen(port, hostname, ()=>{
    console.log(`Server is running. You can access it from http://localhost:${port} or http://<your_IP>:${port}`);
})