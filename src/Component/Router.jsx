import {  createBrowserRouter } from "react-router-dom";
import Main from "./Main";
import Home from "./Home";
import Login from "./Login";
import Contact from "./Contact";
import About from "./About";
import Myprofile from "./Myprofile";
import Appointment from "./Appointment";
import Alldoc from "./Alldoc";
import Doc from "./Doc";
import Alldoctors from "./Alldoctors";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<Main></Main>,
        children:[
            {
                path:'/',
                element:<Home></Home>
            },
            {
                path:'/login',
                element:<Login></Login>
            },
            {
                path:'/contact',
                element:<Contact></Contact>
            },
            {
                path:'/about',
                element:<About></About>
            },
            {
                path:'/profile',
                element:<Myprofile></Myprofile>
            },
            {
                path:'/appointment',
                element:<Appointment></Appointment>
            },
            {
                path:'/alldoc',
                element:<Alldoc></Alldoc>
            },
            {
                path:'/alldoc/:speciality',
                element:<Alldoc></Alldoc>
            },
            {
                path:'/doc/:_id',
                element:<Doc></Doc>
            }
        ]

    }
])