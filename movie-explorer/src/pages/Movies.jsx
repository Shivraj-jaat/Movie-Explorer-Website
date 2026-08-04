import React, { useState, useEffect } from 'react'
import { fetchPopularMovies } from '../services/apiService'
import MovieCard from "../components/MovieCard"
import { use } from 'react'

const Movies = () => {

    const [movies, setMovies] = useState([])
    const [search, setSearch] = useState("")
    const [minRating, setMinRating] = useState(0)
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)

    const fetchMovieData = async (page = 1) => {
        try {
            let movieData = await fetchPopularMovies(page)
            setMovies(movieData)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMovieData(page)
    }, [page])

    const filteredMovies = movies.filter((m) => {
        const matchedSearch = m.title.toLowerCase().includes(search.toLowerCase())
        const matchedRatings = m.vote_average >= minRating

        return matchedSearch && matchedRatings
    })


    if (loading) {
        return (
            <h2 className='text-xl font-semibold animate-pulse text-center mt-10'>Loading Movies...</h2>
        )
    }

    return (
        <div className='min-h-screen bg-gray-100 p-4 sm:p-8'>
            <h1 className='text-2xl sm:text-3xl font-bold text-center mb-8'>Popular Movies</h1>

            <div className='max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4 mb-8 px-2 sm:px-4'>
                <input type="text" placeholder='Search Movie...' className='w-full py-3 border border-gray-300 sm:flex-1 px-5 shadow-md rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition duration-500'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)} />

                <select className='w-full sm:w-48 border border-gray-300 px-5 py-3 shadow-md rounded-xl outline-none focus:ring-2 focus:ring-yellow-500 transition duration-500 '
                    value={minRating}
                    onChange={(e) => setMinRating(e.target.value)}
                >
                    <option value="0">All Ratings</option>
                    <option value="5">⭐ 5+</option>
                    <option value="6">⭐ 6+</option>
                    <option value="7">⭐ 7+</option>
                    <option value="8">⭐ 8+</option>
                    <option value="9">⭐ 9+</option>
                </select>
            </div>

            {filteredMovies.length === 0 ?
                <p className='text-center text-gray-700 text-lg font-semibold'>No Movies Found 😓</p> :
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mx-auto px-2 sm:px-4'>
                    {filteredMovies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            }

            {/* Pagination */}
            <div className='flex flex-wrap justify-center items-center mt-8 gap-4 '>
                <button
                    className={`px-4 py-2 rounded font-medium ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"} `}
                    onClick={() => page > 1 && setPage(page - 1)}  >Previous</button>

                <button className='font-semibold'>{page}</button>

                <button
                    className='px-4 py-2 rounded font-medium bg-blue-600 hover:bg-blue-700 text-white'
                    onClick={() => setPage(page + 1)}
                >Next</button>
            </div>


        </div>
    )
}

export default Movies
