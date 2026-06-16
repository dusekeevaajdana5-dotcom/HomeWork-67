import Toolbar from "../../components/Toolbar/Toolbar.tsx";
import Breakfast from "../../components/Breakfast/Breakfast.tsx";
import Dinner from "../../components/Dinner/Dinner.tsx";
import Lunch from "../../components/Lunch/Lunch.tsx";
import Snack from "../../components/Snack/Snack.tsx";



const Home = () => {

    return (
        <>
        <Toolbar/>
           <Breakfast/>
            <Lunch/>
            <Dinner/>
            <Snack/>
        </>
    )
};

export default Home;