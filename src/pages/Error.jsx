import React from 'react'
import { Link } from 'react-router'
import Navbar from '../components/Navbar'

const Error = () => {
  return (
    <div className=''>
      <Navbar />
        <h1 className='text-7xl font-bold text-red-600 dark:text-black text-center py-40'>404 Not Fount</h1>
       <div className='text-center'>
       <button className='btn btn-success '>
          <Link to={'/'}>Go to Home pages</Link>
        </button>
       </div>
    </div>
  )
}

export default Error