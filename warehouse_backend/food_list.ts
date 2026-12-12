//è dichiarato come un array di Food objects 

export interface Food {
    id: string | string[];
    name: string;
    type: string
};

const food_list: Food[] = [
    {
        id: "1",
        name: "crackers",
        type: "solid"
    },
    {
        id: "2",
        name: "sprite",
        type: "liquid"
    },
    {
        id: "3",
        name: "mint",
        type: "spice"
    },
    {
        id: "4",
        name: "chocolate",
        type: "solid"
    },
    {
        id: "5",
        name: "mayo",
        type: "cream"
    }

]

//module.exports = {food_list} // JS
export default food_list;