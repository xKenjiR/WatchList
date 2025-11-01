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
  budget: number;
  revenue: number;
  media_type: "movie";
};

export type ShowType = {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  first_air_date: string;
  number_of_seasons: number;
  number_of_episodes: number;
  genres: GenreType[];
  genre_ids: number[];
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  cast: CastType[];
  status: string;
  media_type: "tv";
};

export type VideoType = {
  site: string;
  type: string;
  key: string;
};

export type ReviewType = {
  author_details: {
    name: string;
    username: string;
    avatar_path: string;
    rating: number;
  };
  content: string;
};
