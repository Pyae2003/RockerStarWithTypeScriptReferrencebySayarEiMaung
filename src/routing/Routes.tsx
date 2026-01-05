import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Template from "../Template";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Comments from "../Pages/Comments";
import Profile from "../Pages/Profile";
import Likes from "../Pages/Likes";

const Routes = () => {

const router = createBrowserRouter([
    {
        path : "/",
        element : <Template/>,
        children : [
            {
                path : "/",
                element : <Home/>
            },
            {
                path : "/login",
                element : <Login/> 
            },
            {
                path : "/register",
                element : <Register/>
            },
            {
                path : "/comments/:id",
                element : <Comments/>
            },
            {
                path : "/profile/:id",
                element : <Profile/>
            },
            {
                path : "/likes/:id",
                element : <Likes/>
            }
        ]
    }
])
  return (
    <div>
        <RouterProvider router={router}/>
    </div>
  )
}

export default Routes