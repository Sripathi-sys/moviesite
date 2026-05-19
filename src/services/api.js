const API_KEY = "151daacfa316fe89a589a7a89c677352";
const BASE_URL="https://api.themoviedb.org/3";



export const getPopularMovies = async () => {

        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
        const data = await response.json()
        return data.results

};

export const searchMovies= async (query) => {

        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&query=${encodedURLComponent(
        query
        )}`
);
        const data = await response.json()
        return data.results

};