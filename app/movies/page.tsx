import MovieCarousel from "@/components/movie-carousel";
import { fetchTypeMovies } from "@/services/api";
import { MovieType } from "@/types/types";

const Movie = async () => {
  const popularMovies: MovieType[] = await fetchTypeMovies("popular");
  const upcomingMovies: MovieType[] = await fetchTypeMovies("upcoming");
  const topMovies: MovieType[] = await fetchTypeMovies("top_rated");
  return (
    <main className="max-w-5xl mx-auto py-5">
      <h1 className="text-3xl font-bold">Movies</h1>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">Popular</h2>
        <MovieCarousel movies={popularMovies} />
      </section>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">Upcoming</h2>
        <MovieCarousel movies={upcomingMovies} />
      </section>
      <section className="pt-5 space-y-2">
        <h2 className="text-xl font-medium">Top Rated</h2>
        <MovieCarousel movies={topMovies} />
      </section>
    </main>
  );
};

export default Movie;
