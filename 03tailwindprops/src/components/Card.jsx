import React from 'react'

function Card() {
  return (
    <div>
       <div className="mx-auto my-8 w-64 overflow-hidden rounded-xl bg-white text-center shadow-lg">
  <img
    className="aspect-square w-full object-cover"
    src="https://images.pexels.com/photos/41299059/pexels-photo-41299059.jpeg"
    alt="Divyansh Seth profile"
  />
  <div className="p-4">
    <h2 className="text-xl font-bold text-black">Divyansh Seth</h2>
    <button className="mt-3 w-full rounded-lg bg-blue-600 py-2 text-white transition-colors hover:bg-blue-700">
   click to see profile
</button>
  </div>
</div>
    </div>
  )
}

export default Card