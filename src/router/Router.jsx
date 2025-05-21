import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import AddPlantly from "../pages/AddPlantly";
import MyPlantly from "../pages/MyPlantly";
import AllPlantly from "../pages/AllPlantly";
import Error from "../components/Error";
import Login from "../pages/registion/Login";
import Register from "../pages/registion/Register";



const router = createBrowserRouter([
    {
        path:'/',
        Component:RootLayout,
        errorElement:<Error />,
        children:[
            {
                index:true,
                Component:Home
            },
            {
                path:'addPlantly',
                Component:AddPlantly
            },
            {
                path:'myPlantly',
                Component:MyPlantly
            },
            {
                path:'allPlantly',
                Component:AllPlantly
            },
            {
                path:'login',
                Component:Login
            },
            {
                path:'register',
                Component:Register
            }
        ]
    }
])

export default router