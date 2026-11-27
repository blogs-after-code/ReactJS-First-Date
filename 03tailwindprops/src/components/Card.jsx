import React from 'react'

/* Note: One level digging only, so make up objects, etc here using javascript and then pass them as props to the child components. */

function Card({username}) {
/* best way, give a default value to the props, if not passed from parent component, then it will take the default value. 
function Card({username = "BOB"}) { */ 
/* function Card(props) { */
  return (
    <div>
        <div className="mx-auto w-full max-w-64 overflow-hidden rounded-xl bg-white text-center shadow-lg">
  <img
    className="aspect-square w-full object-cover"
    src="https://images.pexels.com/photos/41299059/pexels-photo-41299059.jpeg"
    alt="Divyansh Seth profile"
  />
  <div className="p-4">
    <h2 className="text-xl font-bold text-black">{username || "Alice"}</h2>
  {/*   <h2 className="text-xl font-bold text-black">{props.username}</h2> */}
    <button className="mt-3 w-full rounded-lg bg-blue-600 py-2 text-white transition-colors hover:bg-blue-700">
   click to see profile
</button>
  </div>
</div>
    </div>
  )
}

export default Card