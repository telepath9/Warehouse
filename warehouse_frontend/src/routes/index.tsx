import { createFileRoute } from '@tanstack/react-router'
import styles from './index.module.css';
import { AddButton, TakeButton, RemoveButton, AddNewButton, SearchButton, ConfirmButton } from '../components/buttons';
import { useRef, useState } from 'react';
import {InputField , InputRange} from '../components/inputfield';


//questa route viene renderizzata nell'outlet di __root.tsx ogni volta che nel path non c'è niente (o meglio c'è solo "/")
//route che si raggiunge con "/"

// i'm at 7:29
export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  //const enterFood = useRef<HTMLInputElement>(null);
  
  const [selected, setSelected] = useState<string | null>(null);  //buttons
  const [inputDisabled, setInputDisabled] = useState<string[]> ([]); //input-fields

   /*function changeState(): void{
       ActiveState===0 ? setActiveState(1) : setActiveState(0);
   }*/

      // o esporto confirm OPPURE
  
  function disableInputs():void {
     // const inputFields = document.getElementsByClassName(styles.foodInputs) as HTMLCollectionOf<Element>;
    const toDisable: HTMLInputElement[] = [document.getElementById("foodGroup") as HTMLInputElement , document.getElementById("foodExpiration") as HTMLInputElement];
    for(let i=0; i < toDisable.length; i++){
        toDisable[i].setAttribute("disabled", "");
        toDisable[i].style.cursor ="not-allowed";
    }
  }

  return (
  <div className={styles.gridContainer}>
   
    <RemoveButton isSelected={selected==="remove"} onClickFunct={() => {setSelected("remove"); setInputDisabled(["foodGroup","foodExpiration"]) }}></RemoveButton>
    <AddNewButton isSelected={selected==="addnew"} onClickFunct={ () => {setSelected("addnew") }}></AddNewButton>

    <AddButton isSelected={selected==="add"} onClickFunct={ () => {setSelected("add"); setInputDisabled(["foodGroup","foodExpiration"]);  }}></AddButton>
    <TakeButton isSelected={selected==="take"} onClickFunct={ () => {setSelected("take"); setInputDisabled(["foodGroup","foodExpiration"]) }}></TakeButton>
    <SearchButton isSelected={selected==="search"} onClickFunct={ () => {setSelected("search"); }}></SearchButton>

    <ConfirmButton onClickFunct={ () => {setSelected("null"); setInputDisabled([]) }}></ConfirmButton>

   {/* 
*/}

    <InputField name_to_display="Food ID" gridArea="box-9" elementId="foodId" placeholder="Enter food ID" ></InputField>
    <InputField name_to_display="Food Name" gridArea="box-4" elementId="foodName" placeholder="Enter food Name" ></InputField>
    <InputField name_to_display="Brand" gridArea="box-10" elementId="foodBrand" placeholder="Enter food Brand" ></InputField>
    <InputField isSelected={selected==="add" || selected==="take" || selected==="remove"} name_to_display="Food Group" gridArea="box-11" elementId="foodGroup" placeholder="Enter food Group"></InputField>

    <InputField isSelected={selected==="add" || selected==="take" || selected==="remove"}name_to_display="Expiration date" gridArea="box-12" elementId="foodExpiration" placeholder="Enter Expiration" ></InputField>


    <InputRange></InputRange>

       

  </div>
  )
} 
