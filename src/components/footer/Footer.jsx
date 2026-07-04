import React from 'react'
import telegram_img from '../../assets/telegram_logo.png'
import twitter_img from '../../assets/twitter_logo.png'
import git_img from '../../assets/GitHub-Symbol.png'

function Footer() {
  return (
    <footer className=" border-t-2 border-gray-400 flex flex-wrap md:justify-between gap-10 px-10 py-7 text-gray-400 overflow-x-hidden">
  
        <div className="flex flex-col gap-4 md:w-80">
          <h2 className="font-serif font-semibold text-2xl text-black">Foody</h2>
          <p className="text-sm sm:text-base">
            Enjoy your favorite food anywhere so its time to eat
          </p>
          <div className="flex gap-3 items-center">
            <a href="#">
              <img 
              src={twitter_img} 
              alt="Twitter"
              width={35}
              />
            </a>
            <a href="#">
              <img src={git_img} 
              alt="github" 
              width={45}
              />
            </a>
            <a href="#">
              <img src={telegram_img} 
              alt="telegram" 
               width={35}
               />
            </a>
          </div>
        </div>

        <div className="flex gap-8 flex-wrap">
          <div className="flex flex-col gap-1 w-32">
            <h3 className="text-xl mb-2 font-bold text-black">Features</h3>
            <a href="#">Core Features</a>
            <a href="#">Pro experience</a>
            <a href="#">Integrations</a>
          </div>
      
          <div className="flex flex-col gap-1 w-32">
            <h3 className="text-xl mb-2 font-bold text-black">Learn more</h3>
            <a href="#">Blog</a>
            <a href="#">Case studies</a>
            <a href="#">Customer stories</a>
            <a href="#">Best practices</a>
          </div>

          <div className="flex flex-col gap-1 w-32">
            <h3 className="text-xl mb-2 font-bold text-black">Support</h3>
            <a href="#">Contact</a>
            <a href="#">Support</a>
            <a href="#">Legal</a>
          </div>
        </div>

    </footer>

  )
}

export default Footer

