import React from 'react'
import special_offer_img from '../../assets/Special_offer.png'
import burgerImg from '../../assets/burger.png'
import springRollImg from '../../assets/spring_roll.png'
import chowmineImg from '../../assets/chowmine.png'
import pizzaImg from '../../assets/pizza.png'
import OfferCardLeft from '../card/OfferCardLeft'
import OfferCardRight from '../card/OfferCardRight'

function Home() {
  return (
    <div className='bg-gray-50'>
      {/* Special Offer Section */}
      <div className='py-8 md:py-16 px-4 sm:px-6 lg:px-10'>
        <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-center'>
          <div className='w-full lg:w-1/2'>
            <img
              src={special_offer_img}
              alt="Special Offer"
              width={550}
              height={200}
              className='rounded-2xl shadow-2xl w-full h-auto object-cover hover:shadow-gray-400/50 transition-shadow duration-300'
            />
          </div>
          <div className='flex flex-col gap-6 justify-center w-full lg:w-1/2'>
            <div className='flex flex-col gap-4'>
              <h2 className='font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-black'>Special Offer</h2>
              <div className='w-20 h-1 bg-gray-800'></div>
              <p className='text-base sm:text-lg text-gray-600 leading-relaxed'>Hurry until you missed the opportunity to purchase something tasty. Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur consectetur dolore quisquam earum, exercitationem cum fuga sequi alias eveniet reiciendis.</p>
            </div>
            <button className='w-full sm:w-auto px-8 h-12 rounded-xl bg-black text-white font-serif hover:bg-gray-800 cursor-pointer text-base font-semibold shadow-lg hover:shadow-xl hover:shadow-gray-400/30 transition-all duration-300 hover:-translate-y-0.5'>Buy Now</button>
          </div>
        </div>
      </div>

      {/* Food Variety Section */}
      <div className='py-12 md:py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-10'>
          <h2 className='font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-center mb-12 text-black'>Food Variety</h2>
          
          <div className='space-y-12 md:space-y-16'>
            <OfferCardRight 
              image={burgerImg}
              hadding="Burger"
              description="Enjoy burger we have alot of varrities in it or you also can tell us what kind of burger and what ingredients you want in your burger"
            />
            <OfferCardLeft
              image={springRollImg}
              hadding="Spring Roll"
              description="Enjoy spring roll we have alot of varrities in it or you also can tell us what kind of spring roll and what ingredients you want in your spring roll"
            />
            <OfferCardRight 
              image={chowmineImg}
              hadding="Chowmine"
              description="Enjoy chowmine we have alot of varrities in it or you also can tell us what kind of chowmine and what ingredients you want in your chowmine"  
            />
            <OfferCardLeft
              image={pizzaImg}
              hadding="Pizza"
              description="Enjoy Pizza we have alot of varrities in it or you also can tell us what kind of Pizza and what ingredients you want in your Pizza"  
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home