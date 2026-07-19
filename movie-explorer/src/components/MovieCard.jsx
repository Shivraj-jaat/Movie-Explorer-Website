import { Link } from "react-router-dom"
import { useState } from "react"
import { toast } from "react-toastify"

const MovieCard = ({ movie }) => {
    return (
        <div className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden relative">
            <button className="absolute top-2 right-2 text-2xl">❤️</button>
            <img src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`} alt="loading" className="w-full h-70 object-cover" />
            <div className="p-4">
                <h3 className="text-xl font-semibold ">{movie.title}</h3>
                <div className="flex justify-between items-center mt-2">
                    <span className="bg-yellow-400 px-2 py-1 rounded text-md font-semibold">⭐ {movie.vote_average}</span>
                    <Link className="text-blue-600 font-medium ">View Details ➡️</Link>
                </div>
            </div>
        </div>
    )
}

export default MovieCard
