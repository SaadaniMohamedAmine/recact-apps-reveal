import React,{type JSX } from 'react'
import Invest from './Invest'

const index = ():JSX.Element => {
  return (
     <div className="p-20 bg-gray-200">
      <h1 className="font-bold text-xl text-gray-500">I am the Investigate page</h1>
      <p className="my-10">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
        consectetur cum excepturi ab ducimus, veniam nisi itaque voluptatem
        laudantium, deleniti enim unde? Quae tempore ullam similique. Eius
        excepturi praesentium dolores.
      </p>
      <Invest />
    </div>
  )
}

export default index