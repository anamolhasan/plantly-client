import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import AddPlantly from "../pages/AddPlantly";
import MyPlantly from "../pages/MyPlantly";
import AllPlantly from "../pages/AllPlantly";
import Error from "../components/Error";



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
            }
        ]
    }
])

export default router