import {useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import type {Info} from "../../types.ts";
import DeleteBtn from "../DeleteBtn/DeleteBtn.tsx";

const Dinner = () => {
    const [dinners, setDinners] = useState<Info[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const {data} = await axiosApi.get("/meal.json");

            if (!data) {
                setDinners([]);
                return;
            }

            const meals = Object.keys(data).map(key => ({
                id: key,
                ...data[key],
            }));

            const dinnerMeals = meals.filter(
                meal => meal.mealType === "Dinner"
            );

            setDinners(dinnerMeals);
        };

        void fetchPage();
    }, []);

    const deleteMeal = async (mealId: string) => {
        await axiosApi.delete(`/meal/${mealId}.json`);

        setDinners(prev =>
            prev.filter(meal => meal.id !== mealId)
        );
    };



    return (
        <div className="block">
            <h4>Dinner</h4>
            {dinners.map((meal) => (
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

export default Dinner;