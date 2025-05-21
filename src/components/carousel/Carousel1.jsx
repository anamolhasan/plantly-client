import React from 'react'

const Carousel1 = () => {
  return (
    <section className="bg-gray-200 rounded-2xl dark:text-gray-800  ">
    <div className="container flex flex-col justify-center p-6 mx-auto  lg:flex-row lg:justify-between">
      <div className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left">
        <h1 className="text-2xl font-bold leading-none sm:text-4xl">Tech Tomorrow Conference</h1>
        <p className="mt-6 mb-8 text-lg sm:mb-12">Join tech leaders, developers, and innovators at the Tech Tomorrow Conference to explore the latest advancements in AI, robotics, and smart technologies shaping our future.</p>
        <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
          {/* <a rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold rounded dark:bg-violet-600 dark:text-gray-50">Suspendisse</a> */}
          <a rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold border rounded dark:border-gray-800">Booking now</a>
        </div>
      </div>
      <div className="flex items-center justify-center  mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128">
        <img src='' alt="" className="object-contain h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128 rounded-2xl" />
      </div>
    </div>
   </section>
  )
}

export default Carousel1