import express, { type Request, type Response, type NextFunction, ErrorRequestHandler } from 'express';

//sintassi: FUNCTION EXPRESSION, utili per poter passare una funct come argomento di un'altra funzione
//PS: la funzione può essere anonima, arrow, o con un nome
//PPS: i middleware sono porzioni di codice che vengono eseguiti dopo la ricezione della REQ e prima dell'invio del RES
export const middleware1 = (req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.originalUrl}`);
    res.send("<h1>404 NOT FOUND</h1>"); 
    next();
}

//module.exports = { middleware1 }

// ERROR HANDLING MIDDLEWARE
// https://markmaksi.hashnode.dev/how-to-handle-errors-in-nodejs-typescript-like-a-senior-developer
export const errorHandler: ErrorRequestHandler = (error: ErrorRequestHandler, req: Request, res: Response, next: NextFunction) => {

    //write the LOGIC !!!!
    
}

//app.use(errorHandler);