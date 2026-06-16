import {useEffect, useState} from "react";
import type {Info} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";

const Breakfast = () => {

    const [breakfasts, setBreakfasts] = useState<Info[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const { data } = await axiosApi.get("/meal.json");

            const meals = Object.values(data) as Info[];

            const breakfastMeals = meals.filter(
                meal => meal.mealType === "Breakfast"
            );

            setBreakfasts(breakfastMeals);
        };

        void fetchPage();
    }, []);


    return (
        <div className="block">
            <h4>Breakfast</h4>
            <div className="inner-block">
            {breakfasts.map((meal, index) => (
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

export default Breakfast;