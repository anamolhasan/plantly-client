import React from 'react'

const AddPlantly = () => {
  return (
     <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4">Add New Plant</h2>
      <form  className="space-y-4">
        <input type="text" name="image" placeholder="Image URL"  className="input" />

        <input type="text" name="plantName" placeholder="Plant Name"  className="input" />

        <select name="category"  className="input">
          <option value="">Select Category</option>
          <option value="succulent">Succulent</option>
          <option value="fern">Fern</option>
          <option value="flowering">Flowering</option>
        </select>

        <textarea name="description" placeholder="Description"  className="input" />

        <select name="careLevel"  className="input">
          <option value="">Select Care Level</option>
          <option value="easy">Easy</option>
          <option value="moderate">Moderate</option>
          <option value="difficult">Difficult</option>
        </select>

        <input type="text" name="wateringFrequency" placeholder="Watering Frequency (e.g., every 3 days)"  className="input" />

        <input type="date" name="lastWateredDate"  className="input" />

        <input type="date" name="nextWateringDate" className="input" />

        <input type="text" name="healthStatus" placeholder="Health Status" className="input" />

        <input type="email" name="userEmail" placeholder="User Email"  className="input" />

        <input type="text" name="userName" placeholder="User Name"  className="input" />

        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold">Add Plant</button>
      </form>

      {/* <ToastContainer /> */}
    </div>
  )
}

export default AddPlantly