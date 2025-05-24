import React from 'react'

const IDo = () => {
  return (
    <div className="bg-green-50 dark:bg-gray-900 py-20 px-5 md:px-20 text-center">
  <h2 className="text-4xl md:text-5xl font-bold text-green-700 dark:text-green-300 mb-6">
    🌍 What Can You Do?
  </h2>
  <p className="max-w-3xl mx-auto text-gray-700 dark:text-gray-300 text-lg mb-12">
    Fighting climate change isn’t easy — and no one can do it alone. We're here to make it easier to plant, care, and connect with nature. You can start making a difference today!
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white dark:bg-gray-700">
      <img
        className="w-full h-52 object-cover"
        src="https://i.ibb.co/mrRKvsBN/download-1.jpg"
        alt="Planting trees"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-green-700 dark:text-green-400">Plant Locally</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Start in your own backyard. A single tree can make a difference.
        </p>
      </div>
    </div>

    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white dark:bg-gray-700">
      <img
        className="w-full h-52 object-cover"
        src="https://i.ibb.co/7MDX647/download.jpg"
        alt="Nurturing trees"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-green-700 dark:text-green-400">Nurture Plants</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Care for the ones you've planted — consistency is key.
        </p>
      </div>
    </div>

    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white dark:bg-gray-700">
      <img
        className="w-full h-52 object-cover"
        src="https://i.ibb.co/0j6Ls1rw/platt-hill.webp"
        alt="Community effort"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-green-700 dark:text-green-400">Inspire Others</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Share your journey and inspire your friends and family to join in.
        </p>
      </div>
    </div>
  </div>
</div>

  )
}

export default IDo