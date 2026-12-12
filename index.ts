/* 
1) for TS, INSTALL: > npm add --save-dev @types/node and > npm install --save-dev typescript @types/express @types/node
2) genera nella root dir il file tsconfig.json. Poi quando devi compilare usa "npx tsc"
3) i file compilati verranno messi in /dist. Per eseguire dovrai scrivere "node dist/index.js"
*/
 // 🔴🔴🔴🔴🔴🔴questo file andrà tolto

import express, { type Express, type Request, type Response,  } from 'express';
import {router} /*as foodRouter*/ from "./routes/food_list.js";
import cors from 'cors'; //CORS serve per il react frontend. sembra funzionare...
//import path from 'node:path';
//import os from 'os';

//-----------------
const app: Express = express();
//const port: number = 3000; OK
//const hostname: string = "0.0.0.0";

// CORS options to allow requests from frontend running on port 5500
const corsOptions = {
    origin: 'http://localhost:5173', // Allow only requests from this origin
    methods: 'GET,POST', // Allow only these methods
    allowedHeaders: ['Content-Type', 'Authorization'] // Allow only these headers
};

// Enable CORS for React frontend
app.use(cors());

//root endpoint. Also it uses foodRouter for routing. Si possono inserire più di una root path ????
app.use('/', router);

//per i form HTML 
//<form> method="post" actions="/api/supplies_list" </form>
app.use(express.urlencoded({extended: false}));

/*
app.listen(port, hostname, ()=>{
    console.log(`Server is running. You can access it from http://localhost:${port} or http://<your_IP>:${port}`);
   
})*/