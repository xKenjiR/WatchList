import Hero from "@/components/hero";
import MovieCarousel from "@/components/movie-carousel";
import { fetchTypeMovies } from "@/services/api";
import { MovieType } from "@/types/types";
import Image from "next/image";

const Movie = async () => {
  const popularMovies: MovieType[] = await fetchTypeMovies("popular");
  const upcomingMovies: MovieType[] = await fetchTypeMovies("upcoming");
  const topMovies: MovieType[] = await fetchTypeMovies("top_rated");
  return (
    <div>
      <div className="fixed -z-1 top-0 w-full h-full">
        <Image
          src={`https://image.tmdb.org/t/p/w1920${popularMovies[0].backdrop_path}`}
          alt=""
          fill
          className="object-cover object-top"
        />
      </div>
      <main className="max-w-5xl mx-auto py-5 space-y-5">
        <Hero hero={{ ...popularMovies[0], media_type: "movie" }} />
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl text-white font-medium">Popular</h2>
          <MovieCarousel movies={popularMovies} />
        </section>
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl text-white font-medium">Upcoming</h2>
          <MovieCarousel movies={upcomingMovies} />
        </section>
        <section className="space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
          <h2 className="text-xl text-white font-medium">Top Rated</h2>
          <MovieCarousel movies={topMovies} />
        </section>
      </main>
    </div>
  );
};

export default Movie;
