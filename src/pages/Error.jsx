import React from 'react'
import { Link } from 'react-router'
import Navbar from '../components/Navbar'

const Error = () => {
  return (
    <div className=''>
      <Navbar />
        <h1 className='text-7xl font-bold text-red-600 dark:text-black text-center pt-40'>404 Not Fount</h1>
        <h2 className='text-3xl py-10 font-bold text-green-800 dark:text-black text-center'>Oops! Page Not Found 🌱</h2>
       <div className='text-center'>
       <button className='btn btn-success '>
          <Link to={'/'}>Go to Home pages</Link>
        </button>
       </div>
    </div>
  )
}

export default Error