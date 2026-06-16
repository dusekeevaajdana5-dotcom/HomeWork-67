import {useEffect, useState} from "react";
import type {Info, Meal} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";

const Lunch = () => {
    const [lunch, setLunch] = useState<Meal[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const {data} = await axiosApi.get("/meal.json");

            const meals = Object.values(data) as Info[];

            const lunchMeals = meals.filter(
                meal => meal.mealType === "Breakfast"
            );

            setLunch(lunchMeals);
        };

        void fetchPage();
    }, []);


    return (
        <div className="block">
            <h4>Lunch</h4>
            <div className="inner-block">
                {lunch.map((meal, index) => (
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

export default Lunch;