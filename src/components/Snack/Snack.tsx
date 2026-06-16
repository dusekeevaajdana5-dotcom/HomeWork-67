import {useEffect, useState} from "react";
import type {Info} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";

const Snack = () => {
    const [snack, setSnack] = useState<Info[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const { data } = await axiosApi.get("/meal.json");
            const meals = Object.values(data) as Info[];

            const snackMeals = meals.filter(meal => meal.mealType === "Snack");
            setSnack(snackMeals);
        };
        void fetchPage();
    },[])



    return (
        <div className="block">
            <h4>Snack</h4>
            <div className="inner-block">
            {snack.map ((snack, index) => (
                <div key={index} >
                    <p>{snack.description}</p>
                    <p>{snack.calories} kcal</p>
                </div>
            ))}
                <div className='btns'>
                    <button>Edit</button>
                    <button>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default Snack;