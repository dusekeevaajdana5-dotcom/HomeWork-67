import CalorieTrackerForm from "../../components/CalorieTrackerForm/CalorieTrackerForm.tsx";

const Home = () => {
    return (



        <div className="mt-4">
            <div className="container-sm">
                <h4>Calorie tracker</h4>
                <hr/>
                <div className="d-flex align-items-center w-25">
                    <p>Total calorie : 900 kcal</p>
                    <button className="btn btn-success ms-auto">Add new meal</button>
                </div>
                <hr/>
                <CalorieTrackerForm/>
            </div>
        </div>
    );
};

export default Home;