export const getFav = () => JSON.parse(localStorage.getItem("favMovie")) || [];

export const addToFav = (movie) => {
    let favs = getFav();
    localStorage.setItem("favMovie", JSON.stringify([...favs, movie]))
}

export const removeFromFav = (id) => {
    const favs = getFav();
    let updatedMovie = favs.filter((m) => m.id !== id);
    localStorage.setItem("favMovie", JSON.stringify(updatedMovie))
}

export const isFav = (id) => {
    const favs = getFav();
    return favs.some((m) => m.id === id)
}