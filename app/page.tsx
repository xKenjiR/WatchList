import MovieCarousel from "@/components/movie-carousel";
import ShowCarousel from "@/components/show-carousel";
import TrendingCarousel from "@/components/trending-carousel";
import { fetchMovies, fetchShows, fetchTrending } from "@/services/api";
import { MovieType, ShowType } from "@/types/types";
import Link from "next/link";

const Home = async () => {
  const trending: (MovieType | ShowType)[] = await fetchTrending();
  const movies: MovieType[] = await fetchMovies();
  const shows: ShowType[] = await fetchShows();

  return (
    <main className="max-w-5xl mx-auto py-5 space-y-5">
      <section className="space-y-2">
        <h2 className="text-xl font-medium select-none">Trending</h2>
        <TrendingCarousel trending={trending} />
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-medium text-zinc-700 hover:text-black transition-colors">
          <Link href={"/movies"}>Movies</Link>
        </h2>
        <MovieCarousel movies={movies} />
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-medium text-zinc-700 hover:text-black transition-colors">
          <Link href={"/shows"}>TV Shows</Link>
        </h2>
        <ShowCarousel shows={shows} />
      </section>
    </main>
  );
};

export default Home;
