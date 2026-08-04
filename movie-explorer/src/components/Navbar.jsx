import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className='bg-linear-to-r from-gray-900 via-black to-gray-900 shadow-xl sticky top-0 z-50'>
            <div className='max-w-8xl mx-auto px-4 sm:px-6'>
                <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 sm:h-16 gap-3'>
                    <Link to="#" className='text-yellow-400 text-2xl sm:text-3xl font-extrabold tracking-wide hover:scale-105 transition duration-400 text-center sm:text-left' >🎬  Movie Explorer</Link>

                    <div className='flex flex-wrap items-center justify-center sm:justify-end gap-2'>
                        <Link to="/" className='text-white px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-400'>Home</Link>
                        <Link to="/movies" className='text-white px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-400'>Movies</Link>
                        <Link to="/fav" className='text-white px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-400'>Favourites</Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar


