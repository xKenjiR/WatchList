export type GenreType = {
  id: number;
  name: string;
};

export type CastType = {
  name: string;
  profile_path: string;
  character: string;
};

export type MovieType = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  release_date: string;
  genres: GenreType[];
  genre_ids: number[];
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  cast: CastType[];
};

export type ShowType = {
  id: number;
  name: string;
  first_air_date: string;
  genre_ids: number[];
  poster_path: string;
};
