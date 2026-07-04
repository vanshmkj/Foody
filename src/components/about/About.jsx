import React from 'react'

function About() {
  return (
    <div className='bg-gray-50 py-12 md:py-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10'>
        <div className='bg-white rounded-3xl shadow-xl p-8 md:p-12 lg:p-16'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-black mb-6'>About Us</h2>
          <div className='w-24 h-1 bg-gray-800 mb-8'></div>
          
          <div className='flex flex-col gap-6 md:text-lg text-gray-600 leading-relaxed'>
            <p className='text-lg sm:text-xl font-medium text-black'>
              Welcome to Foody — a place where good food meets great memories 🍽️
            </p>
            <p>We believe that food is more than just something to eat. It’s comfort, culture, and connection. Our goal is to share delicious recipes, food ideas, and inspiration that anyone can enjoy, whether you’re a beginner in the kitchen or a passionate food lover.</p>
            <p className='font-semibold text-black'>At Foody, we focus on:</p>
            <ul className='list-disc pl-6 space-y-2'>
              <li className='hover:translate-x-2 transition-transform duration-200'>Easy and tasty recipes</li>
              <li className='hover:translate-x-2 transition-transform duration-200'>Fresh ingredients and simple cooking methods</li>
              <li className='hover:translate-x-2 transition-transform duration-200'>Food that brings people together</li>
            </ul>
            <p>Every recipe is created with love and tested to make sure it’s flavorful, reliable, and enjoyable. From everyday meals to special dishes, we want to help you cook with confidence and happiness.</p>
            <p className='text-lg sm:text-xl font-medium text-black'>Thank you for visiting our website and being part of our food-loving community. Let’s cook, eat, and enjoy together! ❤️</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About