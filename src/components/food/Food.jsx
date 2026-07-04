import React from 'react'
import FoodCard from '../card/FoodCard'
import Burger_01 from '../../assets/burger.png'
import chowmine_01 from '../../assets/chowmine.png'
import pizza_01 from '../../assets/pizza.png'
import springroll_01 from '../../assets/spring_roll.png'

const Food = () => {
  return (
    <div className='p-4 sm:p-6 md:p-10'>
      {/* Burger Section */}
      <div className='mb-8 md:mb-10'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4'>
          <h2 className='font-bold text-xl sm:text-2xl md:text-4xl'>Burger</h2>
          <button className='bg-gray-200 h-8 px-4 rounded-md font-semibold text-sm hover:bg-gray-300 transition-colors w-full sm:w-auto'>Customize +</button>
        </div>

        <div className='flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory'>
          <div className='snap-start'>
            <FoodCard 
              image={Burger_01}
              hadding="Saled burger"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.5}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={Burger_01}
              hadding="Saled burger"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.4}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={Burger_01}
              hadding="Saled burger"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.7}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={Burger_01}
              hadding="Saled burger"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.8}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={Burger_01}
              hadding="Saled burger"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.6}
            />
          </div>
        </div>
      </div>

      {/* Chowmine Section */}
      <div className='mb-8 md:mb-10'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4'>
          <h2 className='font-bold text-xl sm:text-2xl md:text-4xl'>Chowmine</h2>
          <button className='bg-gray-200 h-8 px-4 rounded-md font-semibold text-sm hover:bg-gray-300 transition-colors w-full sm:w-auto'>Customize +</button>
        </div>

        <div className='flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory'>
          <div className='snap-start'>
            <FoodCard 
              image={chowmine_01}
              hadding="Chowmine"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.5}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={chowmine_01}
              hadding="Chowmine"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.4}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={chowmine_01}
              hadding="Chowmine"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.7}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={chowmine_01}
              hadding="Chowmine"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.8}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={chowmine_01}
              hadding="Chowmine"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.6}
            />
          </div>
        </div>
      </div>

      {/* Pizza Section */}
      <div className='mb-8 md:mb-10'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4'>
          <h2 className='font-bold text-xl sm:text-2xl md:text-4xl'>Pizza</h2>
          <button className='bg-gray-200 h-8 px-4 rounded-md font-semibold text-sm hover:bg-gray-300 transition-colors w-full sm:w-auto'>Customize +</button>
        </div>

        <div className='flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory'>
          <div className='snap-start'>
            <FoodCard 
              image={pizza_01}
              hadding="Pizza"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.5}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={pizza_01}
              hadding="Pizza"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.4}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={pizza_01}
              hadding="Pizza"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.7}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={pizza_01}
              hadding="Pizza"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.8}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={pizza_01}
              hadding="Pizza"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.6}
            />
          </div>
        </div>
      </div>

      {/* Spring Roll Section */}
      <div className='mb-8 md:mb-10'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4'>
          <h2 className='font-bold text-xl sm:text-2xl md:text-4xl'>Spring Roll</h2>
          <button className='bg-gray-200 h-8 px-4 rounded-md font-semibold text-sm hover:bg-gray-300 transition-colors w-full sm:w-auto'>Customize +</button>
        </div>

        <div className='flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory'>
          <div className='snap-start'>
            <FoodCard 
              image={springroll_01}
              hadding="Spring Roll"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.5}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={springroll_01}
              hadding="Spring Roll"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.4}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={springroll_01}
              hadding="Spring Roll"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.7}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={springroll_01}
              hadding="Spring Roll"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.8}
            />
          </div>
          <div className='snap-start'>
            <FoodCard 
              image={springroll_01}
              hadding="Spring Roll"
              description="it's a saled burger with potato tikki"
              price={100}
              rating={4.6}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Food