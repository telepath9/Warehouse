import express from 'express';
import food_list from "../food_list"; //va sempre a prendere il file .ts
export const router = express.Router();
// middleware that is specific to this router
/*const timeLog = (req: Request, res: Response, next: NextFunction) => {
  console.log('Time: ', Date.now());
  next();
};
router.use(timeLog);*/
// home page / route
router.get('/', (req, res) => {
    res.send('Birds home page');
    res.status(200).json({ success: true, data: food_list });
});
// /about route
router.get('/about', (req, res) => {
    res.send('About FOOD');
});
// Default exports: If a module is focused on a single object, class, or function, use a default export.
//quando un modulo offre più utils e ci vogliamo concentrare su una singola entità
//export default router; 
//Whenever possible, use NAMED imports/exports rather than default imports. This approach helps maintain better readability
