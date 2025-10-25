export type GenreType = {
  id: number;
  name: string;
};

export type MovieType = {
  id: number;
  title: string;
  release_date: string;
  genre_ids: number[];
  poster_path: string;
};

export type ShowType = {
  id: number;
  name: string;
  first_air_date: string;
  genre_ids: number[];
  poster_path: string;
};
