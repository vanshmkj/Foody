import { useState } from 'react'
import {Link,NavLink} from 'react-router-dom'

function Header(){
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return(
        <header className='md:py-5 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center sticky top-0 backdrop-blur-md bg-white/80 z-50 text-black gap-3'>
            <div className='flex justify-between items-center w-full sm:w-auto'>
                <h1 className='md:text-6xl text-3xl font-bold'>
                    <Link
                    to='/'
                    onClick={closeMenu}
                    >FOODY
                    </Link></h1>
                <button 
                    className='sm:hidden text-2xl p-2 hover:text-orange-700 transition-colors'
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? '✕' : '☰'}
                </button>
            </div>
            
            {/* Mobile menu */}
            <nav className={`${isMenuOpen ? 'flex' : 'hidden'} sm:flex w-full sm:w-auto`}>
                <ul className='flex flex-col sm:flex-row justify-center sm:justify-around text-sm lg:text-[20px] md:text-[18px] font-semibold w-full sm:w-auto gap-6 sm:gap-8'>
                    <li><NavLink to="/" 
                    className={({isActive}) =>
                                        `block py-2 px-4 duration-200 ${isActive ? "text-orange-700": "text-black"}  hover:bg-gray-50 lg:hover:bg-transparent  hover:text-orange-700 lg:p-0 rounded-lg sm:rounded-none`
                                    }
                    onClick={closeMenu}
                    >Home</NavLink></li>
                    <li><NavLink to='/food'
                    className={({isActive}) =>
                                        `block py-2 px-4 duration-200 ${isActive ? "text-orange-700": "text-black"}  hover:bg-gray-50 lg:hover:bg-transparent  hover:text-orange-700 lg:p-0 rounded-lg sm:rounded-none`
                                    }
                    onClick={closeMenu}
                    >Food</NavLink></li>
                    <li><NavLink to='/about'
                    className={({isActive}) =>
                                        `block py-2 px-4 duration-200 ${isActive ? "text-orange-700": "text-black"}  hover:bg-gray-50 lg:hover:bg-transparent  hover:text-orange-700 lg:p-0 rounded-lg sm:rounded-none`
                                    }
                    onClick={closeMenu}
                    >About</NavLink></li>
                    <li><NavLink to='/contactUs'
                    className={({isActive}) =>
                                        `block py-2 px-4 duration-200 ${isActive ? "text-orange-700": "text-black"}  hover:bg-gray-50 lg:hover:bg-transparent  hover:text-orange-700 lg:p-0 rounded-lg sm:rounded-none`
                                    }
                    onClick={closeMenu}
                    >ContactUs</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}
export default Header
