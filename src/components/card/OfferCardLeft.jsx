import React from 'react'

function OfferCardLeft({image,hadding,description}) {
  return (
    <div className='py-8 md:py-12 px-4 sm:px-6 lg:px-10'>
      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-center'>
        <div className='w-full lg:w-1/2 order-2 lg:order-1'>
          <div className='flex flex-col gap-6 justify-center'>
            <h2 className='font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-black'>{hadding}</h2>
            <div className='w-20 h-1 bg-gray-800'></div>
            <p className='text-base sm:text-lg text-gray-600 leading-relaxed'>{description}</p>
            <button className='w-full sm:w-auto px-8 h-12 rounded-xl bg-black text-white font-serif hover:bg-gray-800 cursor-pointer text-base font-semibold shadow-lg hover:shadow-xl hover:shadow-gray-400/30 transition-all duration-300 hover:-translate-y-0.5'>Buy Now</button>
          </div>
        </div>
        <div className='w-full lg:w-1/2 order-1 lg:order-2'>
          <img 
            src={image}
            alt={`${hadding} image`}
            width={400}
            className='rounded-2xl shadow-2xl w-full h-auto object-cover hover:shadow-gray-400/50 transition-shadow duration-300'
          />
        </div>
      </div>
    </div>
  )
}

export default OfferCardLeft