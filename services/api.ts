"use server";
const TMDB_CONFIG = {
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

export const fetchTrending = async () => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/trending/all/week`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error("Failed to trending.");
  const data = await res.json();
  return data.results;
};

export const fetchSearch = async (page: number, search: string) => {
  const res = await fetch(
    `${TMDB_CONFIG.BASE_URL}/search/multi?page=${page}&query=${search}`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    }
  );
  if (!res.ok) throw new Error(`Failed to fetch search with query: ${search}.`);
  const data = await res.json();
  return data.results;
};

export const fetchMovies = async () => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/discover/movie`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error("Failed to fetch movies.");
  const data = await res.json();
  return data.results;
};

export const fetchTypeMovies = async (type: string) => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${type}`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error(`Failed to fetch movies of type: ${type}.`);
  const data = await res.json();
  return data.results;
};

export const fetchMoviesGenre = async (page: number, genre: string) => {
  const res = await fetch(
    `${TMDB_CONFIG.BASE_URL}/discover/movie?page=${page}&with_genres=${genre}`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    }
  );
  if (!res.ok) throw new Error(`Failed to fetch movies genre: ${genre}.`);
  const data = await res.json();
  return data.results;
};

export const fetchShows = async () => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/discover/tv`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error("Failed to fetch tv shows.");
  const data = await res.json();
  return data.results;
};

export const fetchTypeShows = async (type: string) => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/tv/${type}`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error(`Failed to fetch tv shows of type: ${type}.`);
  const data = await res.json();
  return data.results;
};

export const fetchShowsGenre = async (page: number, genre: string) => {
  const res = await fetch(
    `${TMDB_CONFIG.BASE_URL}/discover/tv?page=${page}&with_genres=${genre}`,
    {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    }
  );
  if (!res.ok) throw new Error(`Failed to fetch tv shows genre: ${genre}.`);
  const data = await res.json();
  return data.results;
};

export const fetchMovie = async (id: string) => {
  const detailRes = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${id}`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!detailRes.ok)
    throw new Error(`Failed to fetch movie details with id: ${id}.`);
  const detailData = await detailRes.json();

  const castRes = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${id}/credits`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!castRes.ok)
    throw new Error(`Failed to fetch movie casts with id: ${id}.`);
  const castData = await castRes.json();

  return { ...detailData, cast: castData.cast };
};

export const fetchShow = async (id: string) => {
  const detailRes = await fetch(`${TMDB_CONFIG.BASE_URL}/tv/${id}`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!detailRes.ok)
    throw new Error(`Failed to fetch tv show details with id: ${id}.`);
  const detailData = await detailRes.json();

  const castRes = await fetch(`${TMDB_CONFIG.BASE_URL}/tv/${id}/credits`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!castRes.ok)
    throw new Error(`Failed to fetch tv show casts with id: ${id}.`);
  const castData = await castRes.json();

  return { ...detailData, cast: castData.cast };
};

export const fetchDetails = async (
  type: "movie" | "tv",
  detail: string,
  id: string
) => {
  const res = await fetch(`${TMDB_CONFIG.BASE_URL}/${type}/${id}/${detail}`, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });
  if (!res.ok) throw new Error(`Failed to fetch details with id: ${id}.`);
  const data = await res.json();

  return data.results;
};
