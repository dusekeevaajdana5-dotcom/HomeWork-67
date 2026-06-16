import {useEffect, useState} from "react";
import CalorieTrackerForm from "../CalorieTrackerForm/CalorieTrackerForm";
import axiosApi from "../../axiosApi";
import type {Info} from "../../types.ts";




const Toolbar = () => {

    const [showForm, setShowForm] = useState(false);

    const [calories, setCalories] = useState<number[]>([]);



    useEffect(() => {
        const fetchPage = async () => {

            const {data} = await axiosApi.get("meal.json");

            if (!data) {
                setCalories([]);
                return;
            }

            const meals = Object.values(data) as Info[];

            const calorieNumbers = meals.map(meal => meal.calories);
            setCalories(calorieNumbers);

        };

       void fetchPage();

    },[]);


    const getTotalCalories = calories.reduce(
        (sum, calorie) => sum + calorie,
        0
    );

    return (
        <div className="container-sm mt-4">
            <h4>Calorie tracker</h4>
            <hr/>
            <div className="d-flex align-items-center w-25">
                <p>Total calorie : {getTotalCalories} kcal</p>
                <button
                    onClick={() => setShowForm(true)}
                    className="btn btn-success ms-auto"
                >
                    Add new meal</button>
            </div>
            {showForm && <CalorieTrackerForm saveClick={()=>{}}/>}
            <hr/>
        </div>
    );
};

export default Toolbar;