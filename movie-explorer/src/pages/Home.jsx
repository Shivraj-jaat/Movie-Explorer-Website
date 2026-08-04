import React from 'react'
import { fetchTrendingMovies, fetchPopularMovies } from "../services/apiService"
import { useState, useEffect } from 'react'
import { Link } from "react-router-dom"

const Home = () => {

    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchTrendingMovies()
            .then((data) => {
                // console.log(data.slice(0, 4))
                setMovies(data.slice(0, 4))
            })
            .catch((err) => {
                console.log(err)
            })
            .finally(() => setLoading(false))
    }, [])



    return (
        <div className='min-h-screen bg-linear-to-b from-black via-cyan-950 to-black text-white'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12'>
                <div className='bg-linear-to-r from-gray-900 via-black to-gray-900 p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-800 '>
                    <h1 className='text-3xl sm:text-5xl font-bold'>🎬 Welcome to Movie Explorer</h1>
                    <p className='text-gray-300 text-base sm:text-lg mt-5 '>Discover Trending and Popular Movies</p>
                    <Link to="/movies" className='inline-block mt-6 bg-yellow-400 text-black font-bold px-6 sm:px-8 py-3 rounded-xl hover:bg-yellow-500 text-base sm:text-lg'>🍿 Explore Movies</Link>
                </div>
            </div>

            <div className='max-w-7xl mx-auto px-4 sm:px-6 pb-10 sm:pb-14'>
                <h2 className='text-2xl sm:text-3xl font-bold text-center text-yellow-400 mb-8 sm:mb-10 animate-pulse text-shadow-md text-shadow-amber-500'>Trending Movies</h2>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-6 pb-14'>
                {movies.map((movie) => (
                    <div
                        key={movie.id}
                        className='bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-lg p-5 hover:shadow-yellow-500/30'
                    >
                        <img
                            src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`} alt="Loading..."
                            className='w-full h-72 sm:h-80 object-cover hover:scale-105 transition duration-500'
                        />

                        <div className='p-3'>
                            <h3 className='text-lg font-bold text-center'>{movie.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home
