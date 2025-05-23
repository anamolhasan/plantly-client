import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { ToastContainer } from 'react-toastify'

const RootLayout = () => {
  return (
    <div  className='bg-gray-50 dark:bg-gray-900'>
        <Navbar />
         <div className='container mx-auto '>
             <Outlet />
         </div>
        <Footer></Footer>
         <ToastContainer />
    </div>
  )
}

export default RootLayout