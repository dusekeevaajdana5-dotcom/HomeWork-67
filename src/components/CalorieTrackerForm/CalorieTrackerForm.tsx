import {type ChangeEvent, type SubmitEvent, useState} from "react";
import type {Meal} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import {useNavigate} from "react-router-dom";
import Spinner from "../Spinner/Spinner.tsx";

interface Props {
    saveClick: () => void;
}


const CalorieTrackerForm = ({saveClick} : Props) => {
    const navigate = useNavigate();

    const [meal, setMeal] = useState<Meal>({
        mealType: "Breakfast",
        description: "",
        calories: 0
    });

    const [loading, setLoading] = useState<boolean>(false);


    let form = null;

    const onChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setMeal(prevState => ({
            ...prevState,
            [name]: name === "calories" ? Number(value) : value,
        }));
    };

    const onFormSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        setLoading(true);

       await axiosApi.post("/meal.json", meal);
       setLoading(false);
       navigate("/")
    };

    if (loading) {
        form = <Spinner />;
    }
    console.log(form);



    return (
        <div className="CalorieTrackerForm w-25">
            {loading && <Spinner />}
            <h4 className="mt-4 mb-4">Add / Edit meal</h4>
            <form onSubmit={onFormSubmit}>
                <select
                    className="form-select"
                    name="mealType"
                    value={meal.mealType}
                    onChange={onChange}
                >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Snack">Snack</option>
                    <option value="Dinner">Dinner</option>
                </select>

                <label htmlFor="description">Meal description</label>
                <input
                    type="text"
                    id="description"
                    name="description"
                    className="form-control mb-3 mt-3"
                    value={meal.description}
                    onChange={onChange}
                />
                <label htmlFor="number">Calories</label>
                <div className="Calories d-flex justify-content-center align-items-center">
                    <input
                        type="phone"
                        id="calories"
                        name="calories"
                        className="form-control"
                        value={meal.calories}
                        onChange={onChange}
                    />
                    <span className="kcal ms-3 fw-bold">kcal</span>
                </div>
                <button onClick={saveClick}  type="submit" className="mt-4 btn btn-success">Save</button>
            </form>
        </div>
    );
};

export default CalorieTrackerForm;