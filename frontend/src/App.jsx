import './App.css'
import AppRoutes from "./routes/AppRoutes"
import Navbar from "./components/Navbar"
import {BrowserRouter} from "react-router-dom"

function App(){
  return(

    <div >

      <BrowserRouter>
        <Navbar/>
        <AppRoutes />
      </BrowserRouter>

    </div>

  );
}

export default App