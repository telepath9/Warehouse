//import { useEffect, useRef } from 'react';
import styles from '../routes/index.module.css';

// Leggi qua perchè distingue quando usare onClick vs addEventListener
// https://www.geeksforgeeks.org/reactjs/how-to-use-addeventlistener-in-react/

/*"ADD" button component DEPRECATED
export function AddButton({btnName} : {btnName: string}){
        const addBtnRef = useRef<HTMLButtonElement>(null);
        //perchè useEffect: quando il component viene renderizzato, viene aggiunto il listener dell'evento!
        useEffect(() => {
            //checks that buttons exists // <------ OLD WAY!!!!
            //const doesItExists = document.getElementById("addBtn");
            /*if(doesItExists){
                const addBtn = doesItExists as HTMLButtonElement;            }
            addBtn.addEventListener("click", addFood);
            //Proper react way to pick an element
            if(addBtnRef && addBtnRef.current){
                addBtnRef.current.addEventListener("click", addFood);
                console.log("> ADD-button listener ENABLED");
            }
            return() => {
                //quando il component viene de-renderizzato, si elimina il listener!!!
                //if(addBtnRef && addBtnRef.current){
                    console.log("> ADD-button listener DISABLED");
                    window.removeEventListener("click", addFood);
                //}
            }
    }, []); 

    return (
        <button ref={addBtnRef} type="button" className={styles.buttons} style={{gridArea: "box-3"}}>
            {btnName}
        </button>
    );
   

}*/

function addFood(): void{
    //const output = document.getElementById(styles.actionDisplay) as HTMLHeadingElement; // [OK]
    const input = document.getElementById(styles.enterFood) as HTMLInputElement; 
    //output.innerText = `action: ADD \n food: ${input.value.toUpperCase()}`;
    
    const foodList = document.getElementById("foodList") as HTMLUListElement;

    //All HTML elements are nodes.Elements are nodes. Attributes are nodes. Texts are nodes.Some elements contain other nodes.
    // Some elements contain text nodes. Some elements contain attribute nodes.<
    const newEntry = document.createElement("li");
    const node = document.createTextNode(input.value.toUpperCase());
    newEntry.appendChild(node);
    foodList.appendChild(newEntry);
    return;
}

export function AddButton(){
    return(
        <button type="button" className={styles.buttons} onClick={addFood} style={{gridArea: "box-3"}}>
           ADD
        </button>
    )
} 

/*{input} : {input: string}*/
function searchFood(): void{

    // querySelectorAll ritorna un NodeList 
    // (attento, è simile ad un array ma non lo è!
    // Infatti non puoi nemmneno usare le funzioni degli array come push/pop/find)
    const foodList = document.querySelectorAll("#foodList li"); 
    const input = document.getElementById(styles.enterFood) as HTMLInputElement; 

    for(let k=0; k < foodList.length; k++){
        if(input.value.toUpperCase() == foodList[k].textContent){
            console.log(`${input.value} FOUND!`);
            return;
        }
    }
    console.log(`${input.value} NOT FOUND :(`);
    return;
}

//for a SIMPLE button it's better doing things this way
export function SearchButton(){
    return(
        <button className={styles.buttons} style={{gridArea: "box-2"}} onClick={searchFood}>    
            SEARCH
        </button>
    );
}

function removeFood(){
    const foodList = document.querySelectorAll("#foodList li"); 
    const input = document.getElementById(styles.enterFood) as HTMLInputElement; 

    for(let k=0; k < foodList.length; k++){
        if(input.value.toUpperCase() == foodList[k].textContent){
            foodList[k].remove();
            console.log(`${input.value} REMOVED!`);
            return;
        }
    }
    console.log(`CAN'T REMOVE ${input.value} because DOESN'T EXISTS :(`);
    return;
}


//for a SIMPLE button it's better doing things this way
export function RemoveButton(){

    //const removeBtnRef =  useRef<HTMLButtonElement>(null);
    return(
        <button className={styles.buttons} style={{gridArea: "box-1"}} onClick={removeFood}>    
            REMOVE
        </button>
    );
}




