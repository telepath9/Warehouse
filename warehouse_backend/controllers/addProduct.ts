/*🔴🔴🔴 i "controllers" sono corrispondono ai REQUEST HANDLERS (cioè la business logic) */



//🟢🟢🟢🟢🟢🟢🟢🟢🟢 MINE 🟢🟢🟢

//import db from "../db/database.js" //lui parte da /dist perchè sarà compilato
import express, { type Request, type Response, type NextFunction } from 'express';


/*
import { query } from "../db/database.js"
// ==> Método responsável por listar todos os 'Products':

export async function showAll(req: Request, res: Response){
  const response = await pool.query('SELECT * FROM products ORDER BY product_name ASC',  );
  res.status(200).send(response.rows);

}


exports.listAllProducts = async (req, res) => {
  const response = await db.query('SELECT * FROM products ORDER BY product_name ASC');
  res.status(200).send(response.rows);
};

*/








//funzione che deve essere eseguita da router.post in food_list
/*export function addProduct(req: Request, res: Response, next: NextFunction{product}: {product: string}){
  //router.post("/add", async (req: Request, res: Response/*, next: NextFunction) => {
    try {
      console.log(req.body);
    } catch (error) {
      console.error(error.message);
    }
  }
*/



//export function showProducts()

import {router} from "../routes/index.js"
/* KEEP doing
router.get("/showAll", (req, res) => {

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Errore nella connessione al database:', err);
  } else {
    console.log('Connessione al database PostgreSQL avvenuta con successo:', res.rows[0].now);
  }
  //client.end() 
});

  res.status(200).send({
    success: 'true',
    message: 'Hello there!'
  });
});
*/