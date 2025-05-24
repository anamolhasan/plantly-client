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
        <Carousel1 />
        <IDo />
        


<section className="my-16 px-4 py-10 bg-blue-50 dark:bg-gray-900 rounded-lg shadow-md max-w-6xl mx-auto">
  <h2 className="text-3xl font-bold text-blue-800 dark:text-blue-300 mb-6 text-center">
    📊 Our Plant Tracker At a Glance
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h3 className="text-xl font-semibold text-gray-700 dark:text-white">+1200</h3>
      <p className="text-gray-600 dark:text-gray-300">Plants Tracked</p>
    </div>
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h3 className="text-xl font-semibold text-gray-700 dark:text-white">+300</h3>
      <p className="text-gray-600 dark:text-gray-300">Active Users</p>
    </div>
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h3 className="text-xl font-semibold text-gray-700 dark:text-white">92%</h3>
      <p className="text-gray-600 dark:text-gray-300">Plant Health Success Rate</p>
    </div>
  </div>
</section>

    </div>
  )
}

export default Home