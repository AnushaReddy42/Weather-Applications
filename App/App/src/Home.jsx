import { Link } from "react-router-dom"

function Home(){
  return(
    <>
    <h1>Welcome Home</h1>
    <Link to="/reg"> Click here to Register</Link><br/>
    <Link to="/log"> Click here to Login</Link>
     </>
  )
}
export default Home