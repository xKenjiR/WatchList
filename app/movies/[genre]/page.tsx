import MoviesGenreScroll from "@/components/movies-genre-scroll";
import { fetchMovieGenres, fetchMoviesGenre } from "@/services/api";
import { GenreType, MovieType } from "@/types/types";
import Image from "next/image";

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
    <div>
      <div className="fixed -z-1 top-0 w-full h-full">
        <Image
          src={`https://image.tmdb.org/t/p/w1920${movies[0].backdrop_path}`}
          alt=""
          fill
          className="object-cover object-top"
        />
      </div>
      <main className="max-w-5xl mx-auto my-5 p-2 rounded-lg bg-black/30 backdrop-blur-xs">
        <h1 className="text-3xl text-white font-bold">{genreDetail?.name}</h1>
        <MoviesGenreScroll first={movies} genre={genre} />
      </main>
    </div>
  );
};

export default MoviesGenrePage;
