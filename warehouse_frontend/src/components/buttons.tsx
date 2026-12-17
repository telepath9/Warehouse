//import { useEffect, useRef } from 'react';
import styles from '../routes/index.module.css';
import { useState } from 'react';

// Leggi qua perchè distingue quando usare onClick vs addEventListener
// https://www.geeksforgeeks.org/reactjs/how-to-use-addeventlistener-in-react/


function enableInputs(): void{
    const inputFields = document.getElementsByClassName(styles.foodInputs) as HTMLCollectionOf<HTMLInputElement>;
    for(let i=0; i < inputFields.length; i++){
        inputFields[i].removeAttribute("disabled");
        inputFields[i].style.cursor ="text";

    }
}

//verrà usata dai buttons: ADD/TAKE/REMOVE
/*
function disableInputs():void {
     // const inputFields = document.getElementsByClassName(styles.foodInputs) as HTMLCollectionOf<Element>;
    const toDisable: HTMLInputElement[] = [document.getElementById("foodGroup") as HTMLInputElement , document.getElementById("foodExpiration") as HTMLInputElement];
    for(let i=0; i < toDisable.length; i++){
        toDisable[i].setAttribute("disabled", "");
        toDisable[i].style.cursor ="not-allowed";
    }
}
*/

export function AddButton({isSelected, onClickFunct}: {isSelected: boolean, onClickFunct: React.MouseEventHandler<HTMLButtonElement>}){
    return(
        //posso passare, all'interno di un operatore condizionale, diversi html elements in base al risultato
        <>
            { isSelected ? (<button style={{gridArea: "box-3"}} onClick={onClickFunct} className={`${styles.buttons} ${styles.selected}`} > ADD </button>)
            : ( <button style={{gridArea: "box-3"}} onClick= {onClickFunct} className={styles.buttons}> ADD
            </button> )}
        </>
    )}


export function RemoveButton({isSelected, onClickFunct}: {isSelected: boolean, onClickFunct: React.MouseEventHandler<HTMLButtonElement>}){
    
    /*col conditional operator in className switcho le classi e dunque lo stato del tasto*/
    return(
        <>
            <button onClick= {onClickFunct} style={{gridArea: "box-7"}} className={isSelected ? (`${styles.removeBtn} ${styles.selected}`): styles.removeBtn}>
                 REMOVE 
            </button>
        </>
)}

export function AddNewButton({isSelected, onClickFunct}: {isSelected: boolean, onClickFunct: React.MouseEventHandler<HTMLButtonElement>}){
    return(
        <>
            <button onClick= {onClickFunct} style={{gridArea: "box-8"}} className={isSelected ? (`${styles.addNewBtn} ${styles.selected}`): styles.addNewBtn}>
                 ADD NEW 
            </button>
        </>
)}

//for a SIMPLE button it's better doing things this way
export function SearchButton({isSelected, onClickFunct}: {isSelected: boolean, onClickFunct: React.MouseEventHandler<HTMLButtonElement>}){

    function searchFood(): void{

        console.log("SEARCH");
        enableInputs();

        // querySelectorAll ritorna un NodeList  (attento, è simile ad un array ma non lo è!
        // Infatti non puoi nemmeno usare le funzioni degli array come push/pop/find)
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

    return(

        <button onClick={onClickFunct} style={{gridArea: "box-2"}} className={isSelected ? (`${styles.buttons} ${styles.selected}`): styles.buttons}>
                SEARCH
        </button>
    );
}

function takeFood(){


    const foodList = document.querySelectorAll("#foodList li"); 
    const input = document.getElementById("foodName") as HTMLInputElement; 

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
export function TakeButton({isSelected, onClickFunct}: {isSelected: boolean, onClickFunct: React.MouseEventHandler<HTMLButtonElement>}){

    return(
       /* <button className={styles.buttons} style={{gridArea: "box-1"}} onClick={takeFood}>    
            TAKE
        </button>*/

        <button onClick={onClickFunct} style={{gridArea: "box-1"}} className={isSelected ? (`${styles.buttons} ${styles.selected}`): styles.buttons}>
                TAKE
        </button>
    );
}



export function ConfirmButton({onClickFunct}: {onClickFunct: React.MouseEventHandler<HTMLButtonElement>}){
    
    function confirm(): void{
        //🟡🔴 [MAKE REQUEST WITH DATA FROM FIELDS]
    
        console.log("QUERY TO DB!");
    }


    return( //styling with 1+ classes   <button className={`${styles.buttons}`} ...>    

        <button onClick={ (clickEvent) => {onClickFunct(clickEvent); confirm()}} className={styles.confirmButton} style={{gridArea: "box-13"}} >    
            CONFIRM
        </button>
    )
}
      
//--------------------------------------------------------------------END OF SHARED STATES 
        
   

/*
export function AddButton2( ){

    //const [addButtonState, setAddButtonState] = useState(false); //usa state per ogni tasto !!!!!!!!!
    const [buttonSelected, setButtonSelected] = useState(false); 

    function addFood(): void{

        setButtonSelected(prevState => !prevState);

        disableInputs();

    
        const input = document.getElementById("foodName") as HTMLInputElement; 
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

    return(
        <button type="button" className={`${styles.buttons} ${buttonSelected ? styles.selectedBtn : ""}`} id="addButton" onClick={addFood} style={{gridArea: "box-3"}}>
           ADD
        </button>
    )
} */

function removeFood(): void{
    //enableInputs();
    //disableInputs();
}

/*
export function RemoveButton(){

    return(
        <button className={styles.buttons} id={styles.removeBtn} onClick={removeFood} style={{gridArea: "box-7"}} >    
            REMOVE
        </button>
    );
}*/


function addNewFood(): void {

    enableInputs();
}


/*
export function AddNewButton(){

    return(
        <button className={styles.buttons} id={styles.addNewBtn} onClick={addNewFood} style={{gridArea: "box-8"}} >    
            ADD NEW
        </button>
    );
}
*/





/*
function addFoodTest(e: React.MouseEvent<HTMLButtonElement>): void{
    //const addButton = document.getElementById("addButton") as HTMLButtonElement;
    /*const currentBtn = e.currentTarget;  //wrap in a function
    currentBtn.style.outline =  "thick solid #a9e1f2";
    currentBtn.style.outlineOffset = "10px";
}*/