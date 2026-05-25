import { useEffect, useState } from "react"

import { useParams } from "react-router-dom"

function MovieDetails() {

  const { id } = useParams()

  const [movie, setMovie] = useState(null)

  const [loading, setLoading] = useState(false)

  async function fetchMovieDetails() {

    try {

      setLoading(true)

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=7b5d9512&i=${id}`
      )

      const data = await response.json()

      setMovie(data)

    } catch (error) {

      console.log(error)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {

    fetchMovieDetails()

  }, [])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="details-page">

      {
        movie && (

          <div className="details-container">

            <img
              src={movie.Poster}
              alt={movie.Title}
            />

            <div>

              <h1>{movie.Title}</h1>

              <p>⭐ IMDb: {movie.imdbRating}</p>

              <p>📅 Year: {movie.Year}</p>

              <p>🎭 Genre: {movie.Genre}</p>

              <p>🎬 Director: {movie.Director}</p>

              <p>🧑 Actors: {movie.Actors}</p>

              <p>📝 Plot:</p>

              <p>{movie.Plot}</p>

            </div>

          </div>

        )
      }

    </div>
  )
}

export default MovieDetails     