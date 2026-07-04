import React from 'react'

function FoodCard({hadding,description,price,image,rating}) {
  return (
    <div className='p-4 flex flex-col items-center gap-4 transition-all duration-300 rounded-2xl w-60 
                    bg-gray-50 border border-gray-200
                    hover:bg-gray-100 hover:border-gray-300
                    shadow-md hover:shadow-xl hover:shadow-gray-400/30
                    hover:-translate-y-1'>
      <div className='w-full flex justify-center'>
        <img src={image} alt={`${hadding} image`}
        width={170}
        height={170}
        className='rounded-xl object-cover'
        />
      </div>

      <div className='w-full px-2 py-3'>

        <div className='flex justify-between items-center mb-2'>
          <h2 className='text-xl font-bold text-black'>{hadding}</h2>
          <p className='bg-green-700 text-white font-bold py-1 px-2 text-sm w-12 text-center rounded-lg'>{rating} *</p>
        </div>

        <p className='text-gray-600 text-[14px] w-full mb-3 leading-relaxed'>{description}</p>

        <div className='flex justify-between items-center'>
          <h4 className='font-bold text-lg text-black'>{price} Rs</h4>
          <button className='bg-[#abffd0] hover:bg-green-400 text-black font-bold px-4 py-2 text-sm rounded-lg transition-all duration-300 hover:scale-105'>Order Now</button>
        </div>

      </div>
    </div>
  )
}

export default FoodCard