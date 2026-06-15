import { useState } from "react";
import CalorieTrackerForm from "../CalorieTrackerForm/CalorieTrackerForm";

const Toolbar = () => {

    const [showForm, setShowForm] = useState(false);


    return (
        <div className="container-sm mt-4">
            <h4>Calorie tracker</h4>
            <hr/>
            <div className="d-flex align-items-center w-25">
                <p>Total calorie : 900 kcal</p>
                <button
                    onClick={() => setShowForm(true)}
                    className="btn btn-success ms-auto"
                >
                    Add new meal</button>
            </div>
            {showForm && <CalorieTrackerForm />}
            <hr/>
        </div>
    );
};

export default Toolbar;