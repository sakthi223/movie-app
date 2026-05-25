import { Link } from "react-router-dom"

function MovieCard({
  title,
  image,
  rating,
  id
}) {

  return (

    <Link
      to={`/movie/${id}`}
      className="movie-link"
    >

      <div className="movie-card">

        <img
          src={image}
          alt={title}
        />

        <h2>{title}</h2>

        <p>⭐ {rating}</p>

      </div>

    </Link>

  )
}

export default MovieCard