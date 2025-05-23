import React from 'react'
import Banner from '../components/Banner'
import NewPlants from '../components/NewPlants'
import Carousel1 from '../components/carousel/Carousel1'

const Home = () => {
  return (
    <div className=''>
        <Banner />
      
        <NewPlants />
        <Carousel1 />
        <h2>Add tow place section</h2>
    </div>
  )
}

export default Home