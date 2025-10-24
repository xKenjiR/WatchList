export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  API_KEY: process.env.MOVIE_API_KEY,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.MOVIE_API_KEY}`,
  },
};

export const fetchMovieGenres = async () => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/genre/movie/list`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error("Failed to fetch movie genres.");
  const data = await res.json();
  return data.genres;
};

export const fetchShowGenres = async () => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/genre/tv/list`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error("Failed to fetch tv shows genres.");
  const data = await res.json();
  return data.genres;
};
