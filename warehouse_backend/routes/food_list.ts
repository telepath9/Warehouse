// Default exports: If a module is focused on a single object, class, or function, use a default export.
//quando un modulo offre più utils e ci vogliamo concentrare su una singola entità
//export default router; 

//Whenever possible, use NAMED imports/exports rather than default imports. This approach helps maintain better readability

import express, { type Request, type Response, type NextFunction, type ErrorRequestHandler } from 'express';
import food_list from "../food_list.js"    //va a prendere il file .ts
import {Food} from "../food_list.js" 
import { middleware1 } from '../middlewares.js';
//import path from 'node:path';

/* NON cancellare perchè può servire in futuro!!!!!!!
import { fileURLToPath } from 'url';
import { dirname } from 'node:path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);*/

/**
 
const router = require('express-promise-router')();[]ok
const productController = require('../controllers/product.controller');

// ==> Definindo as rotas do CRUD - 'Product':

// ==> Rota responsável por criar um novo 'Product': (POST): localhost:3000/api/products
router.post('/products', productController.createProduct);

module.exports = router;
 */


export const router = express.Router();

//import {addProduct} from "./dist/controllers/addProduct.js"

// import producController --> cos'è ???
// RICORDATI DI IMPORTARE ADDPRODUCT FUNCT !!!!
//router.post('/add', /*o metto arrow funct o la importo da addproducts*/);


router.post('/add', (error: ErrorRequestHandler, req: Request, res: Response, next: NextFunction) => {

    try {
      console.log(req.body);
    } catch (error) {
      //console.error(error.message);
    }
});



//middleware that helps the app read JSON data sent from the client (like in POST/PUT req) and makes it available in "req.body"
router.use(express.json());  


// home page / route
router.get('/star', (req: Request, res: Response, next: NextFunction) => {
  //res.status(200).json({success: true, data: food_list});
    //root: path.join(__dirname, "index.html"),

    const options = {
      root: "./",   //path della root dir
      dotfiles: "deny" as const,
      headers: {
        'x-timestamp': Date.now(),
        'x-sent': true,
      },
    };

    res.json({success: "HOLLA!!!"});
    
    /* OLD WAY (used for MULTI-PAGE-APP)
    res.status(200).sendFile("index.html", options, (err) =>{
    if (err) {
      next(err);
    } else {
      console.log('Success');
    }
  });*/
});


// ADD check esistenza !!!
router.get("/:name" , (req: Request, res: Response) =>{

    const {name} = req.params;
    const findFood = food_list.find( (findFood) => findFood.name === name)
    res.json({success: true, data: findFood});
})


// /about route
router.get('/info', (req: Request, res: Response) => {
  /*console.log(typeof req.params.name);
  console.log(typeof req.params);*/
  res.send('Warehouse is a web-app to manage my food supplies @ home');
});


//Endpoint per inserire un nuovo food in supplies_list
//nmon c'è bisogno di inserire ID perchè nel momento in cui faccio la post,
// automaticamente viene accodato la post e l'ID viene generato da solo.
router.post("/", (req:Request, res:Response) => {
/*eseguire la post: da POSTMAN, select "Body" e poi "Raw" e inserisci un nuovo elemento in formato json*/
    console.log(req.body);
    const newFood = req.body;
    food_list.push(newFood);   
    res.status(200).json({success: true, data: food_list});
})

//la PUT request mi permette di aggiornare/modificare una risorsa già esistente in un dato URI.
//in questo caso accedo alla posizione interessata nell'array nel JSON ed aggiorno le proprietà dell'item 
router.put("/:id", (req:Request, res:Response) => {
    
    const {id}= req.params;    // id lo prende dai params inseriri nell'url (.../:id) !         {id} <-- object destructuring
    const editFood: Food = req.body;  //contiene i dati del nuovo cibo da inserire 
    //let idClone: number = Number(id);

    if(Number(id)-1 <= food_list.length){
        food_list[Number(id)-1].id = id;
        food_list[Number(id)-1].name = req.body.name;
        food_list[Number(id)-1].type = req.body.type;
        food_list[Number(id)-1] = editFood;
        res.status(200).json({success: true, message: "item updated", data: food_list})
    }

    else{
        res.status(404).json({success: false, message: "you can't update an item that not exists"})
    }
})


//ma è meglio eliminare direttamente l'entry specificata dall'array o rendere i suoi campi NULL ???? ( forse la 2)
router.delete("/:id", (req,res) => {
    const {id} = req.params;
    const index: number = food_list.findIndex((food)=> food.id === id);

    if(index > -1){
        console.log(`removed food with ID: ${id} @ INDEX: ${index}`);
        //reminder: food_list è una shallow copy del file .json
        food_list.splice(index, 1);
        res.status(200).json({success: true, data: food_list});
    }

    else{
        console.log(`ID: ${id} Not found | Foodlist lenght:  ${food_list.length}`);
        res.status(404).json({success: false, message: "can't DELETE an item that does not exists"})
    }
})


//per tutte le routes (da /food_list in poi perchè ho settato /food_list come root ) che non ho gestito
router.all("/*splat", middleware1); 