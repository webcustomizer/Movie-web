import { useEffect, useState } from "react";
import Card from "./Card";
import Search from "./Search";
import Pagination from "./Pagination";

const Api = () => {
  const [finalData, setFinalData] = useState([]);
  const [query, setQuery] = useState();
  const [isLoading, setisLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      setisLoading(true);
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyOGMzNDZjNThmZTYyOTNjNTIwNmFkMDg4YWQzNGM2ZiIsIm5iZiI6MTc2MjA4NDgzNy41ODYsInN1YiI6IjY5MDc0N2U1YTM1YWFmMzU4YWY5MmU3MCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.r3LtZfDe8zJj0-B9VhTrDOEFshey3NERd1MAdpkW5K8",
        },
      };
      try {
        const URL = query
          ? `https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=${page}`
          : `https://api.themoviedb.org/3/discover/movie?include_adult=false&language=en-US&page=${page}`;

        const FetchDataApi = await fetch(URL, options);
        const res = await FetchDataApi.json();
        setFinalData(res.results || []);
        setisLoading(false);
      } catch (error) {
        console.log(error);
      } finally {
        setisLoading(false);
      }
    };
    fetchData();
    if (query) {
      document.title = query + "🎬 Movie Explorer | TMDB App";
    } else {
      document.title = "🎬 Movie Explorer | TMDB App";
    }
  }, [query, page]);

  return (
    <>
      <Search setQuery={setQuery} query={query} />
      <div className="movie-container">
        {finalData.length === 0 && (
          <div className="loading-container">
            <p className="loading-text">🎬 No movies found 😢</p>
          </div>
        )}
        {isLoading ? (
          <div className="loading-container">
            <p className="loading-text">
              🎬 Loading movies... please wait ⏳🔥
            </p>
          </div>
        ) : (
          <>
            {finalData.map((movie) => (
              <Card key={movie.id} movie={movie} />
            ))}
          </>
        )}
      </div>
      <Pagination page={page} setPage={setPage} />
    </>
  );
};

export default Api;
