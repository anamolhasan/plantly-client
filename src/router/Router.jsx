import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import MyPlantly from "../pages/MyPlantly";
import AllPlantly from "../pages/AllPlantly";
import Error from "../pages/Error";
import Login from "../pages/registion/Login";
import Register from "../pages/registion/Register";
import AllPlantDetails from "../pages/PlantDetails";
import AddPlant from "../pages/AddPlant";
import PrivateRoute from "../provider/PrivateRoute";
import UpdatePlantly from "../pages/UpdatePlantly";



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
            // {
            //     path:'addPlantly',
            //     Component:AddPlantly
            // },
            {
                path:'myPlantly',
                element:<PrivateRoute>
                    <MyPlantly />
                </PrivateRoute>
            },
            {
                path:'/updatePlantly/:id',
                loader:({params})=>fetch(`http://localhost:3000/plantly/${params.id}`),
                element:<PrivateRoute>
                    
                    <UpdatePlantly />
                </PrivateRoute>
            }, 
            {
                path:'allPlantly',
                loader:()=>fetch('http://localhost:3000/plantly'),
                Component:AllPlantly
            },
            {
                path:'allPlantlyDetails/:id',
                loader:({params})=>fetch(`http://localhost:3000/plantly/${params.id}`),
                Component:AllPlantDetails
            },
            {
                path:'AddPlantForm',
                element: <PrivateRoute>
                    <AddPlant />
                </PrivateRoute>
            },
            {
                path:'login',
                Component:Login
            },
            {
                path:'register', 
                Component:Register
            },
            // {
            //   path:'*',
            //   Component: <Error />
            // }
        ]
    }
])

export default router