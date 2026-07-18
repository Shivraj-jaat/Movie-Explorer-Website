import { Link } from "react-router-dom"
import { useState } from "react"
import { toast } from "react-toastify"

const MovieCard = ({ movie }) => {
    return (
        <div className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden relative">
            <button>F</button>
            <img src="" alt="" />
            <div>
                <h3></h3>
                <div>
                    <span></span>
                    <Link>View Details ➡️</Link>
                </div>
            </div>
        </div>
    )
}

export default MovieCard
