import './App.css'
import Home from "./pages/Home/Home.tsx";
import {Route, Routes} from "react-router-dom";

const App = () => {


  return (
      <>
          <main className="main container">
              <Routes>
                  <Route  path="/" element={<Home/>}/>
              </Routes>
          </main>
      </>
  )
}

export default App
