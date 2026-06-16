import {useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import type {Info, Meal} from "../../types.ts";

const Dinner = () => {
    const [dinners, setDinners] = useState<Meal[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const {data} = await axiosApi.get("/meal.json");

            const meals = Object.values(data) as Info[];

            const dinnerMeals = meals.filter(
                meal => meal.mealType === "Dinner"
            );

            setDinners(dinnerMeals);
        };

        void fetchPage();
    }, []);


    return (
        <div className="block">
            <h4>Dinner</h4>
            <div className="inner-block">
                {dinners.map((meal, index) => (
                    <div key={index}>
                        <p>{meal.description}</p>
                        <p>{meal.calories} kcal</p>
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

export default Dinner;