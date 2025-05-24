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
import PlantDetails from "../pages/PlantDetails";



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
                loader:({params})=>fetch(`https://plantly-server-ten.vercel.app/plantly/${params.id}`),
                element:<PrivateRoute>
                    
                    <UpdatePlantly />
                </PrivateRoute>
            }, 
            {
                path:'allPlantly',
                loader:()=>fetch('https://plantly-server-ten.vercel.app/plantly'),
                Component:AllPlantly
            },
            {
                path:'plantlyDetails/:id',
                loader:({params})=>fetch(`https://plantly-server-ten.vercel.app/plantly/${params.id}`),
               element:<PrivateRoute >
                 <PlantDetails />
               </PrivateRoute>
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