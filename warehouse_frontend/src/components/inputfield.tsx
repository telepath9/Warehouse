import styles from '../routes/index.module.css';

interface InputFieldProps{
    name_to_display: string;
    gridArea: string;
    elementId: string; //evita di usare ID per lo styling !!!
    placeholder: string;
    isSelected?: boolean;
}


export function InputField({name_to_display,gridArea, elementId, placeholder, isSelected}: InputFieldProps, ){

    return(
        <div style={{gridArea: gridArea}} className={styles.inputNlabel} >
            
            <label htmlFor={elementId} className={styles.labels}>{name_to_display}</label>
            { isSelected ? (<input type="search" disabled className={styles.foodInputs} id={elementId} placeholder={placeholder}>
            </input>  ) : (<input type="search" className={styles.foodInputs} id={elementId} placeholder={placeholder}>
            </input>  ) }
            
        </div>
    )
}

export function InputRange(){
    return(
        <div style={{gridArea: "box-6"}} className={styles.inputNlabel}>
            <label htmlFor="quantity" className={styles.labels}>Quantity</label>
            <input type="number" className={styles.foodInputs} id="quantity" placeholder="1+"  min="1" max="200">
            </input> 
        </div>
    )
}