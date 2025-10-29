import MoviesGenreScroll from "@/components/movies-genre-scroll";
import { fetchMovieGenres, fetchMoviesGenre } from "@/services/api";
import { GenreType, MovieType } from "@/types/types";

const MoviesGenrePage = async ({
  params,
}: {
  params: Promise<{ genre: string }>;
}) => {
  const { genre } = await params;
  const genres: GenreType[] = await fetchMovieGenres();
  const genreDetail = genres.find((gen) => gen.id === Number(genre));
  const movies: MovieType[] = await fetchMoviesGenre(1, genre);
  return (
    <main className="max-w-5xl mx-auto py-5">
      <h1 className="text-3xl font-bold">{genreDetail?.name}</h1>
      <MoviesGenreScroll first={movies} genre={genre} />
    </main>
  );
};

export default MoviesGenrePage;
