import Axios from 'axios'

//import from .env file 
const apiKey = import.meta.env.VITE_API_KEY
const baseUrl = import.meta.env.VITE_BASE_URL

export const fetchTrendingMovies = async () => {
    try {
        const res = await Axios.get(`${baseUrl}/trending/movie/day?api_key=${apiKey}&language=en-US`)
        // console.log(res)
        return res.data.results
    } catch (error) {
        console.log(error, "Error in fetching movies")
    }
}

export const fetchPopularMovies = async (page = 1) => {
    try {
        const res = await Axios.get(`${baseUrl}/movie/popular?api_key=${apiKey}&language=en-US&page=${page}`)
        // console.log(res.data.results)
        return res.data.results
    } catch (error) {
        console.log(error, "Error in fetching movies")
    }
}