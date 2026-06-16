import {useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import DeleteBtn from "../DeleteBtn/DeleteBtn.tsx";
import type {Info} from "../../types.ts";

const Lunch = () => {
    const [lunch, setLunch] = useState<Info[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const {data} = await axiosApi.get("/meal.json");

            const meals = Object.keys(data).map(key => ({
                id: key,
                ...data[key],
            }));

            const lunchMeals = meals.filter(
                meal => meal.mealType === "Lunch"
            );

            setLunch(lunchMeals);
        };

        void fetchPage();
    }, []);

    const deleteMeal = async (mealId: string) => {
        await axiosApi.delete(`/meal/${mealId}.json`);

        setLunch(prev =>
            prev.filter(meal => meal.id !== mealId)
        );
    };


    return (
        <div className="block">
            <h4>Lunch</h4>
                {lunch.map((meal) => (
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

export default Lunch;