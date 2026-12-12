// 🔴🔴🔴 this is the EXPRESS app setup (middleware, api/routes, ...) 🔴🔴🔴
// app.ts ESPORTA l'istanza "app" di tipo Express 

import express, { type Express, type Request, type Response,  } from 'express';
import cors from 'cors'; //CORS serve per il react frontend. sembra funzionare...
import {router} from "./routes/index.js"
//import index from "./routes/index.js"  //⚪ con "type": "module" bisogna inserire anche l'estensione. PS: 
//import path from 'node:path';
//import os from 'os';

// const productRoute = require('./routes/product.routes');
//import {router} /*as foodRouter*/ from "./routes/food_list.js";


const app: Express = express();
app.use(express.urlencoded({extended: false})); //// Parse URL-encoded data
app.use(express.json()); //Parses incoming JSON data sent from the client (e.g. POST/PUT req) and makes it available in "req.body"
app.use(express.json({ type: 'application/vnd.api+json' })); // A che serve ?????

// CORS options to allow requests from frontend running on port 5500
const corsOptions = {
    origin: 'http://localhost:5173', // Allow only requests from this origin
    methods: 'GET, POST, PUT, DELETE', // Allow only these methods
    allowedHeaders: ['Content-Type', 'Authorization'] // Allow only these headers
};

// Enable CORS for React frontend
app.use(cors());

// is it a middleware ???
//app.use(index);



//root endpoint. per tutte le routes che avranno "/" come prefisso, verrà eseguito il middleware ROUTER .
app.use('/', router); 


//import {router} /*as foodRouter*/ from "./routes/index.js";

export default app;