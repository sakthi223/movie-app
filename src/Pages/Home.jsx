import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"
import SearchBar from "../components/SearchBar"
import MovieCard from "../components/MovieCard"

function Home() {

  const [search, setSearch] = useState("harry potter")

  const [movies, setMovies] = useState([])

  const [loading, setLoading] = useState(false)

  const [error, setError] = useState("")

  async function fetchMovies() {

    try {

      setLoading(true)

      setError("")

      const response = await fetch(
            `https://www.omdbapi.com/?apikey=7b5d9512&s=${search}`
            )
      const data = await response.json()

      if (data.Response === "True") {
        setMovies(data.Search)
      } else {
        setError(data.Error)
        setMovies([])
      }

    } catch (error) {

      setError("Something went wrong")

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {

    fetchMovies()

  }, [])

  return (
  <div>

    <Navbar />

    <SearchBar
      search={search}
      setSearch={setSearch}
      fetchMovies={fetchMovies}
    />

    {loading && <h2>Loading...</h2>}

    {error && <h2>{error}</h2>}

    <div className="movie-container">

      {
        movies.map((movie) => (

        <MovieCard
            key={movie.imdbID}
            id={movie.imdbID}
            title={movie.Title}
            image={movie.Poster}
            rating={movie.Year}
        />

        ))
      }

    </div>

  </div>
)
}

export default Home