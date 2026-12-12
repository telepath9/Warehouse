// (FOR TANSTACK router)
//npm install @tanstack/react-router
//npm install --save-dev @tanstack/router-vite-plugin

import { useState, useEffect } from 'react'
import './App.css'
/*import { TanStackRouterDevtools} from  "@tanstack/react-router-devtools"
import { RouterProvider} from "@tanstack/react-router" */

function App() {

  
  //const [data, setData] = useState(null);
  //const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({});

  async function callApi(){
    try{
      const response = await fetch("http://localhost:3000/");
      if(!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json(); //si mette in attesa di res
      setMessage(data); //aggiorno message 
      console.log(data);
    }
    catch(error){
      console.log("error message: ", error);
    }
  }


  //⚪useEffect è un HOOK che permette di sincronizzare un component con un sistema esterno (nodejs)
  //poichè è un HOOK, va chiamato PRIMA del RETURN. un hook non può essere chiamato dentro un loop/conditions.
  //per fare quest'ultima, bisogna estrarre un nuovo component e spostarci dentro lo state.
  /*useEffect(() => {
    fetch('http://localhost:3000/')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []);*/

  return (
    <>
    {/*<RouterProvider router={router} />
      <TanStackRouterDevtools router={router} />*/}
      <h1>HELLO</h1>
      
      <button onClick={() => callApi()}>GET req to NODE</button>


      <h1> {message && message.success}</h1>
      <h1>{/*data.success*/}</h1>
      
    
    </>
  )
}



export default App
