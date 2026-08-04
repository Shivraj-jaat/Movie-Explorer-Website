import React from 'react'
import { getFav } from '../components/fav'
import MovieCard from '../components/MovieCard'

const Favourite = () => {
    const favs = getFav()

    if (favs.length === 0) {
        return (
            <h2 className='text-center text-xl font-semibold mt-10 animate-bounce'>No favourite movies</h2>
        )
    }
    return (
        <div className='min-h-screen bg-gray-100 py-8 px-4 sm:px-6'>
            <h1 className='text-xl sm:text-2xl font-bold text-center text-blue-400 text-shadow-lg text-shadow-blue-600 mb-10'>Favourite Movies</h1>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mx-auto'>
                {favs.map((m) => (
                    <MovieCard key={m.id} movie={m} />
                ))}
            </div>
        </div>
    )
}

export default Favourite
