const Card = ({ movie }) => {
  return (
    <div className="movie-card">
      <div className="movie-image">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt="No Poster Found"
        />
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-date">{movie.release_date}</p>

        <div className="movie-stats">
          <span className="movie-rating">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
          <span className="movie-lang">
            {movie.original_language.toUpperCase()}
          </span>
        </div>

        <p className="movie-overview">
          {movie.overview
            ? movie.overview.slice(0, 100) + "..."
            : "No description available."}
        </p>
      </div>
    </div>
  );
};

export default Card;
