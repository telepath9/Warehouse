import { createFileRoute } from '@tanstack/react-router'
import styles from './index.module.css';
import { AddButton, RemoveButton, SearchButton } from '../components/buttons';
import { useRef } from 'react';



//questa route viene renderizzata nell'outlet di __root.tsx ogni volta che nel path non c'è niente (o meglio c'è solo "/")
//route che si raggiunge con "/"

// i'm at 7:29
export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {

  const enterFood = useRef<HTMLInputElement>(null);

  return (
  <>
    <section className={styles.gridContainer}>
      {/*<button type="button" className={styles.buttons} style={{gridArea: "box-1"}}>
        REMOVE
      </button>*/}

      <RemoveButton></RemoveButton>

      {/*<button type="button" className={styles.buttons} style={{gridArea: "box-2"}}>
        SEARCH
      </button>*/}

      <SearchButton></SearchButton>

      <AddButton></AddButton>

    

      <input type="search" ref={enterFood} className={styles.foodInputs} id={styles.enterFood} name="enterFood" placeholder="Enter food name" style={{gridArea: "box-4"}}>
      </input>  

      <input type="number" id={styles.enterQuantity} className={styles.foodInputs} name="quantity" placeholder="1+" style={{gridArea: "box-6"}} min="1" max="200">
      </input> 

      {/*<h2 id={styles.actionDisplay} style={{gridArea: "box-5"}}>Show ACTION + FOOD</h2>*/}

      <div id={styles.displayDiv} style={{gridArea: "box-5"}}>
        <h2 id={styles.actionDisplay} >Show ACTION + FOOD</h2>

        <ul id="foodList" style={{fontSize: "24px"}}>
          
        </ul>
        

      </div>
      
    </section>
  
  
   
  </>
  )
} 

/*<div className="p-2">
      <h3 className={styles.header1} id={styles.h1fontcolor}>Hello from Index!</h3>
    </div>*/