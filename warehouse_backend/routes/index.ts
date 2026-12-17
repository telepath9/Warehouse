// INDEX ESPORTA "router" IN APP.TS
// Acts as the entry point for the module folder, typically exporting routes or integrating the module into the app.

import express, { ErrorRequestHandler, type Express, type Request, type Response } from 'express';
export const router = express.Router();

// main route (a cui si accede da "/")
router.get('/', (req, res) => {
  res.status(200).send({
    success: 'true',
    message: 'Hello there!'
  });
});

//export default router; ES style for TS
//⚪ riguardo quest'ultima riga: per fare funzionare "import index from "./routes/index.js" bisogna esportare
// con "default" l'oggetto "router"


import { pool, showProducts } from "../db/database.js"


router.get("/checkConn", (req, res) => {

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
      message: 'DB connected!'
    });
});

// GEt che mi mostra tutti i prodotti nel DB !!!
router.get('/showAll', (req:Request, res:Response) => {

  showProducts();

  res.status(200).send({
    success: 'true',
    message: 'Table will be printed to Console!'
  });
});

// FOOD object that searchProduct MUST return !!!!!!!!
export interface Food {
  id: string;
  name: string;
  //brand: string;
  //food_group: string;
  //expiration_date: any; // unknown è come any ma non sopprime il type-checker
  //quantity: number;
};
/*
const poolo: Food[] = [{id:"ss", name:"rkk" }];
console.log(poolo[0].id);*/

// called inside SEARCH QUERY [ OK 🟢🟢🟢] ora devi adattare tutte le HTTP req che chiamano QUESTA !!!
async function searchProduct(searchQueryStr: string, name: string | string[]): Promise<Array<any> | string>{

  try {

    if(typeof name=== "string"){
      const res = await pool.query(searchQueryStr, [name]);
      const queryResult: Promise<Array<any> | string> = new Promise((resolve) => {
        console.log("[searchProduct] \t RES.ROWS -> ", res.rows);
        //console.log(`[searchProduct] \t RES.ROWS ->  ${res.rows}`);


        //se esiste, ritorna l'object , altrimenti ritorna "no"
        //res.rows.length > 0 ? resolve(res.rows) : resolve("no"); 
        res.rows.length > 0 ? resolve(res.rows) : resolve(res.rows); 
      });
      return queryResult;  
    }
    else{     //se il tipo è string[]

      const res = await pool.query(searchQueryStr, name);
      const queryResult: Promise<Array<any> | string> = new Promise((resolve) => {
        console.log("[searchProduct] \t RES.ROWS -> ", res.rows);
        //console.log(`[searchProduct] \t RES.ROWS ->  ${res.rows}`);

        res.rows.length > 0 ? resolve(res.rows) : resolve(res.rows); 
      });
      return queryResult;  
    }
  } 
  catch (err) {
    console.error(err)
    const queryResult = Promise.resolve("error");
    return queryResult;  
  }
}

//  SEARCH QUERY  [ OK ]
router.get("/search/:name", (req: Request, res: Response) => {

  // ( string | string[] ) COULD break the query ???
  const {name} = req.params;
  const searchQuery = "SELECT * FROM food WHERE name=$1";
  let queryResult: Promise<object | string> = searchProduct(searchQuery, name);  // change to Promise<object | string>
  
  queryResult.then((value) => {
    //console.log("PROMISE value: ", value)
    res.status(200).json({QuerySuccess: true, productExists: value });
  });

})

// NEXT : COLLEGA AL FRONTEND

import { removeProduct } from '../db/database.js';

//"REMOVE" QUERY: elimina la row dell'item in questione, dalla tabella del DB. []

/* query EXample:
{   
    "id": "11",
    "name":"mozzarella"
}
*/

// [ OK ]
router.post("/remove", (req:Request, res:Response) => {

  const removeQuery = "DELETE FROM food WHERE id=$1 AND name=$2";
  const toRemove = [req.body.id, req.body.name];

  const searchQuery = "SELECT * FROM food WHERE id=$1 AND name=$2";
  const querySearchRes: Promise<Array<any> | string> = searchProduct(searchQuery, toRemove);
  
  querySearchRes.then((exists) => {
    console.log("(REMOVE) PROMISE value: ", exists);

    if(exists.length > 0){ 
      console.log("exists kebngg", exists.length);
      const queryRemoveRes: Promise<string> = removeProduct(removeQuery, toRemove);
      queryRemoveRes.then((value) => {
        res.status(200).json({QuerySuccess: true, itemRemoved: value });
      }) 
    }
    else{
      console.log("|Can't delete a product that doesn't exists")
      res.status(200).json({QuerySuccess: true, productFound: exists, itemRemoved: "no" });
    }
  });
})

//former takeItem                            formerly (itemName: string)
async function updateValue(takeQueryStr: string, itemName: string[]): Promise<string>{
  try{
    //const res = await pool.query(takeQueryStr, itemName); [itemname]
    await pool.query(takeQueryStr, itemName); 
    console.log("[ROW UPDATED]");
    const queryResult: Promise<string> = Promise.resolve("yes");
    return queryResult;  
  }
  catch(err){
    console.error(err)
    const queryResult: Promise<string> = Promise.resolve("error");
    return queryResult;  
  }
}


// [ OK ] TAKE: esegue un SEARCH. Se item esiste nel DB, fa UPDATE di quantity con Qty-=1.
/* POST body example:
 {   
    "id": "11",
    "name":"mozzarella",
    "quantity": 2
}*/

// UPDATE: uno fra req.body.id && .brand è OBBLIGATORIO. la presenza di entrambi è concessa , mentre l'assenza di entrambi NO.
router.post("/take", (req:Request, res:Response) => {

  const takeQuery:string = "UPDATE food SET quantity = quantity-$3 WHERE id=$1 AND name=$2";  
  const searchItemIdName: string[] = [req.body.id, req.body.name]; 
  const toTake: string[] = [req.body.id, req.body.name, Math.abs(req.body.quantity)]; 
  
  const searchQuery:string = "SELECT id, name, quantity FROM food WHERE id=$1 AND name=$2";  //qui la query ritorna solo la quantity
  const querySearchRes: Promise<Array<any> | string> = searchProduct(searchQuery, searchItemIdName);
  
  querySearchRes.then((resrows) => {
    if(typeof resrows === "object" && resrows.length > 0 && resrows[0].quantity > 0){ // vuol dire che ESISTE. exists è un array di <any>

      let newQty: number = resrows[0].quantity - Math.abs(req.body.quantity) ;
      console.log("(TAKE) Updated Quantity : ", newQty);

      const queryTakeRes: Promise<string> = updateValue(takeQuery, toTake); 
      queryTakeRes.then((value) => {
        console.log(`Units Taken: ${value}\n`);
        res.status(200).json({QuerySuccess: true, productTaken: value, currentQuantity: newQty });
      }) 

    }

    else{ //se non esiste, "exists" sarà === []. Se esiste ma qty==0
      console.log("Product doesn't exists OR there are 0 units \n")
      res.status(200).json({QuerySuccess: true, itemFound: resrows, itemTaken: "no" });
    }
  });
})

//  ADD QUERY:
/* CHECK if PRod EXiSTS:    IF EXISTS --> UPDATE QUANTITY ATTRIBUTE IN THE TABLE
                            IF NOT EXISTS --> CREATE NEW ROW 
 */


async function addNewItem(myQuery: string, itemName: string[]): Promise<string>{
  try{
    const res = await pool.query(myQuery, itemName);
    console.log("QUERY EXECUTED");
    const queryResult: Promise<string> = Promise.resolve("yes");
    return queryResult;  
  }
  catch(err){
    console.error(err)
    const queryResult: Promise<string> = Promise.resolve("error");
    return queryResult;  
  }
}

//🟡 nel FRONTEND- bisogna impacchettare i dati del product in un JSON ed eseguire un fetch/tanstack query.
// [OK 🟢]
router.post("/addnew", (req:Request, res:Response) => {
/*eseguire la post: da POSTMAN, select "Body" e poi "Raw" e inserisci un nuovo elemento in formato json*/
      
  const addNewItemQuery: string = "INSERT INTO food (id, name, brand, food_group, expiration_date, quantity) VALUES ($1, $2, $3, $4, NULL, $5)";
  const newItem: string[] = [req.body.id , req.body.name, req.body.brand, req.body.food_group, req.body.quantity]; 
  
  const searchQuery = "SELECT * FROM food WHERE id=$1";  
  const SearchByIdRes: Promise<Array<any> | string> = searchProduct(searchQuery, req.body.id); 

  SearchByIdRes.then((rows) => {

    if(rows.length == 0){ // duplicate ID check : se searchProduct non lo trova, allora si può aggiungere
      const addNewItemRes: Promise<Array<any> | string> = addNewItem(addNewItemQuery, newItem);

      addNewItemRes.then((value) => {
        console.log(`NEW item added: ${value}\n`);
        res.status(200).json({QuerySuccess: true, newItemAdded: value });
      }) 
    }
    else{ 
      console.log(`\n|> Items found: ${rows.length} <|\n`);
      res.status(201).json({success: true, data: `(ID) Item already exists in the DB`});
    }
  });
 
/* 
  // query parametrizzata
  pool.query(addProductQuery, newItem, (err, res) => {

  //dovrei usare try-catch ?
  if (err) {
    console.error('Errore nell\'esecuzione della query:', err);
  } 
  else {
    console.log('Query SUCCESSFUL'  /*, res.rows);
  }
  }); */
})

/*
{   
    "id": "3",
    "name":"mozzarella",
    "brand": "santalucia",
    "food_group": "cheese",
    "quantity": 8 
}
 */
// [ OK ] !!!!!!!!!!!
router.post("/add", (req: Request, res: Response) => {

  const addItemQuery: string = "UPDATE food SET quantity = quantity+$3 WHERE id=$1 AND name=$2";
  const itemAndQty: string[] = [req.body.id, req.body.name, Math.abs(req.body.quantity)]; 
  
  console.log("(BODY content) >> ", itemAndQty);

  const searchQuery = "SELECT id, name, quantity FROM food WHERE id=$1 AND name=$2";  //qui la query ritorna solo la quantity
  const itemIdName: string[] = [req.body.id, req.body.name]; 
  const querySearchRes: Promise<Array<any> | string> = searchProduct(searchQuery, itemIdName);

  querySearchRes.then((resrows) => {

    //if(value.length>0){
      if(typeof resrows === "object" && resrows.length > 0 && resrows[0].quantity > 0){ // vuol dire che ESISTE. exists è un array di <any>

      //&& "quantity" in exists[0]
      let newQty: number = resrows[0].quantity + Math.abs(req.body.quantity);
      console.log("(ADD) Updated Quantity : ", newQty);

      const queryTakeRes: Promise<string> = updateValue(addItemQuery, itemAndQty); //yop
      queryTakeRes.then((value) => {
        console.log(`Units Added: ${Math.abs(req.body.quantity)}\n`);
        res.status(200).json({QuerySuccess: true, productTaken: value, currentQuantity: newQty });
      }) 

    }

    /*else{ //se non esiste, "exists" sarà === []. Se esiste ma qty==0
      console.log("Product doesn't exists OR there are 0 units \n")
      res.status(200).json({QuerySuccess: true, itemFound: resrows, itemTaken: "no" });
    }*/


    //}

    else{
      console.log("Item NOT found. To ADD a new item, send a POST to /addnew URL");
      res.status(201).json({success: true, data: `to ADD a new item, send a POST to /addnew URL`});
    }


  });

})