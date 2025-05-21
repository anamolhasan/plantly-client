import React from 'react'

const Carousel3 = () => {
  return (
     <section className="bg-black text-white dark:text-gray-800 rounded-3xl">
    <div className="container flex flex-col justify-center p-6 mx-auto  lg:flex-row lg:justify-between">
      <div className="flex items-center justify-center p-6 mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128">
        <img src="https://i.ibb.co.com/RTsRM98n/bookwarms.jpg" alt="" className="rounded-2xl object-contain h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128" />
      </div>
      <div className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left">
        <h1 className="text-2xl font-bold leading-none sm:text-4xl">Bookworms Reading Fest</h1>
        <p className="mt-6 mb-8 text-lg sm:mb-12">Immerse yourself in a world of words at the Bookworms Reading Fest. From author meetups to storytelling corners and book swaps, this event celebrates literature and builds a stronger reading community for all ages.</p>
        <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
          {/* <a rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold rounded dark:bg-violet-600 dark:text-gray-50">Suspendisse</a> */}
          <a rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold border rounded dark:border-gray-800">Booking now</a>
        </div>
      </div>
    </div>
  </section>
  )
}

export default Carousel3