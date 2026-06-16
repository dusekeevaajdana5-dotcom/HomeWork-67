import {useEffect, useState} from "react";
import type {Info} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import DeleteBtn from "../DeleteBtn/DeleteBtn.tsx";

const Snack = () => {
    const [snack, setSnack] = useState<Info[]>([]);

    useEffect(() => {
        const fetchPage = async () => {
            const { data } = await axiosApi.get("/meal.json");

            const meals = Object.keys(data).map(key => ({
                id: key,
                ...data[key],
            }));


            const snackMeals = meals.filter(meal => meal.mealType === "Snack");
            setSnack(snackMeals);
        };
        void fetchPage();
    },[])


    const deleteMeal = async (mealId: string) => {
        await axiosApi.delete(`/meal/${mealId}.json`);

        setSnack(prev =>
            prev.filter(meal => meal.id !== mealId)
        );
    };



    return (
        <div className="block">
            <h4>Snack</h4>
            {snack.map((meal) => (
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

export default Snack;