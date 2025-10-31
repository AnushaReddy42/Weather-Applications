import {BrowserRouter,Route,Routes} from "react-router-dom"
import Login from "./Login";
import Register from "./Register";
import './App.css';
import Home from "./Home";

function App(){
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/reg" element={<Register/>}></Route>
      <Route path="/log" element={<Login/>}></Route>      
    </Routes>
    </BrowserRouter>
     </>
  )
}
export default App;