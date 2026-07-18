import React, { useState, useEffect } from 'react'
import { fetchPopularMovies } from '../services/apiService'
import MovieCard from "../components/MovieCard"

const Movies = () => {

    const [movies, setMovies] = useState([])
    const [search, setSearch] = useState("")
    const [minRating, setMinRating] = useState(0)
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)

    return (
        <div className='min-h-screen bg-gray-100 p-8'>
            <h1 className='text-3xl font-bold text-center mb-8'>Popular Movies</h1>

            <div className='max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4 mb-8 px-4'>
                <input type="text" placeholder='Search Movie...' className='w-full py-3 border border-gray-300 sm:flex-1 px-5 shadow-md rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition duration-500' />
                <select className='w-full sm:w-48 border border-gray-300 px-5 py-3 rounded-xl shadow-md rounded-xl outline-none focus:ring-2 focus:ring-yellow-500 transition duration-500 '>
                    <option value="0">All Ratings</option>
                    <option value="5">⭐ 5+</option>
                    <option value="6">⭐ 6+</option>
                    <option value="7">⭐ 7+</option>
                    <option value="8">⭐ 8+</option>
                    <option value="9">⭐ 9+</option>
                </select>
            </div>
        </div>
    )
}

export default Movies
