import React from 'react'
import Banner from '../components/Banner'
import NewPlants from '../components/NewPlants'
import Carousel1 from '../components/carousel/Carousel1'
import IDo from '../components/IDo'

const Home = () => {
  return (
    <div className=''>
        <Banner />
      
        <NewPlants />
       
        <IDo />
        


<section className="mb-20 px-6 py-14 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 rounded-3xl shadow-xl max-w-7xl mx-auto transition-all duration-300">
  <h2 className="text-4xl font-extrabold text-center text-green-700 dark:text-green-300 mb-10 tracking-tight">
    🌱 Plant Tracker Overview
  </h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
      <div className="text-5xl mb-3 text-green-500">🌿</div>
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white">+1,200</h3>
      <p className="text-gray-600 dark:text-gray-400 mt-1">Plants Tracked</p>
    </div>
    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
      <div className="text-5xl mb-3 text-blue-500">👥</div>
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white">+300</h3>
      <p className="text-gray-600 dark:text-gray-400 mt-1">Active Users</p>
    </div>
    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
      <div className="text-5xl mb-3 text-yellow-500">🌞</div>
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white">92%</h3>
      <p className="text-gray-600 dark:text-gray-400 mt-1">Health Success Rate</p>
    </div>
  </div>
</section>


    </div>
  )
}

export default Home