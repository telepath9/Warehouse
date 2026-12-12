import { Client, Pool,  QueryResult, QueryResultRow } from 'pg' //con typescript devi anche runnare "npm install -D @types/pg"
import dotenv from 'dotenv';
dotenv.config();

// [ts-node] : per eseguire direttamente .ts files senza compilazione!!
// (for .env) DATABASE_URL=postgres://{db_username}:{db_password}@{host}:{port}/{db_name} 

// [OK] Connect to DB with .env creds. a quanto pare conviene usare client perchè POOL delega a CLIENT !!! (src: node-postgres docs)
export const pool = new Pool({
  connectionString: process.env.DB_URL
});
await pool.connect()

//export default pool;

// test conn1  [OK]
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Errore nella connessione al database:', err);
  } else {
    console.log('Connessione al database PostgreSQL avvenuta con successo:', res.rows[0].now);
  }
  //client.end() 
});

export async function removeProduct(removeQueryStr: string, itemIdAndName: string[]): Promise<string>{
  let queryResult: Promise<string>; 
  
  try{
    const res = await pool.query(removeQueryStr, itemIdAndName);
    console.log("Rows deleted: ", res.rowCount);
    queryResult = Promise.resolve("yes");
  }
  catch(err){
    console.error(err)
    queryResult = Promise.resolve("error");
    return queryResult;  
  }

  return queryResult;
}


/*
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
      message: 'Hello there!'
    });
});
*/
// da exportare. verrà eseguita come, es: file_da_cui_proviene.query(...)
/*export function query({text, params}: {text:string, params:string[]}){
  pool.query(text, params);
}*/

// forse è queklla giusta ----------> prova !!!!!!!!!!!!
// questa dev'essere chiamata quando client invia nell'URL ".../show"
export async function showProducts(){

  pool.query('SELECT * FROM food', (err, res) => {
    if (err) {
      console.error('Errore nell\'esecuzione della query:', err);
    } else {
      console.log('Risultati della query:', res.rows);
    }
  }
  )

}


//router.get("/show" , showAll);


/*
export const query = <T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> => pool.query(text, params); */
// MA ALLORA PERCHè AGGIUNGERE QUESTO LAYER IN PIù ??? NON è MEGLIO USARE pool.query DIRETTAMENTE ????


// test conn2 [OK]--------- (EVENT listener)
/* client.on('connect', () => {
  console.log('DB connected!!');
}); */

 
// CLIENT --> GET/POST --> SERVER(NODEjs) --> query to DB

// EVENTO: quando ricevo una GET da CLIENT, esegui questa
function getReq() {

  pool.query('SELECT * FROM food', (err, res) => {
    if (err) {
      console.error('Errore nell\'esecuzione della query:', err);
    } else {
      console.log('Risultati della query:', res.rows);
    }
    //pool.end();
  });

}

//NEXT: implementa GET / POST / PUT !!!

const addQuery: string = "INSERT INTO food (id, name, brand, food_group, expiration_date, quantity) VALUES ($1, $2, $3, $4, NULL, $5)";
/*const values: string[] = ["9" , "nutella", "ferrero", "condiment/sauce", "4"]; esempio

// OK !!!
pool.query(addQuery, values, (err, res) => {
  if (err) {
    console.error('Errore nell\'esecuzione della query:', err);
  } else {
    console.log('Risultati della query:', res.rows);
  }
  pool.end();
});

*/



