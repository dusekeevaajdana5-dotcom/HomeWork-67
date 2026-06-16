import {useEffect, useState} from "react";
import type {Info} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import DeleteBtn from "../DeleteBtn/DeleteBtn.tsx";

const Breakfast = () => {

    const [breakfasts, setBreakfasts] = useState<Info[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const { data } = await axiosApi.get("/meal.json");

            const meals = Object.keys(data).map(key => ({
                id: key,
                ...data[key],
            }));


            const breakfastMeals = meals.filter(
                meal => meal.mealType === "Breakfast"
            );

            setBreakfasts(breakfastMeals);
        };

        void fetchPage();
    }, []);

    const deleteMeal = async (mealId: string) => {
        await axiosApi.delete(`/meal/${mealId}.json`);

        setBreakfasts(prev =>
            prev.filter(meal => meal.id !== mealId)
        );
    };





    return (
        <div className="block">
            <h4>Breakfast</h4>
            {breakfasts.map((meal) => (
                <div key={meal.id}>
                    <p>{meal.description}</p>
                    <p>{meal.calories} kcal</p>
                    <div className="btns">
                        <button>Edit</button>

                        <DeleteBtn
                            onDelete={() => deleteMeal(meal.id)}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Breakfast;